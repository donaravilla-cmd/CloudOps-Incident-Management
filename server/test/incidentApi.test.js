
const assert = require("node:assert/strict");
const http = require("node:http");
const test = require("node:test");
const Incident = require("../models/Incident");
const app = require("../app");

const startServer = () =>
    new Promise((resolve) => {
        const server = app.listen(0, () => resolve(server));
    });

const request = (
    server,
    { method = "GET", path, body, rawBody } = {}
) =>
    new Promise((resolve, reject) => {
        const address = server.address();
        const payload =
            rawBody === undefined ? JSON.stringify(body) : rawBody;

        const req = http.request(
            {
                hostname: "127.0.0.1",
                port: address.port,
                method,
                path,
                headers:
                    payload === undefined
                        ? {}
                        : {
                              "content-type": "application/json",
                              "content-length": Buffer.byteLength(payload),
                          },
            },
            (res) => {
                let responseBody = "";

                res.setEncoding("utf8");

                res.on("data", (chunk) => {
                    responseBody += chunk;
                });

                res.on("end", () => {
                    resolve({
                        status: res.statusCode,
                        body: responseBody
                            ? JSON.parse(responseBody)
                            : null,
                    });
                });
            }
        );

        req.on("error", reject);

        if (payload !== undefined) {
            req.write(payload);
        }

        req.end();
    });

const closeServer = (server) =>
    new Promise((resolve, reject) => {
        server.close((error) =>
            error ? reject(error) : resolve()
        );
    });

test("incident API validates input and returns safe errors", async (t) => {
    const server = await startServer();

    try {
        await t.test(
            "allows only valid incident fields and creates an incident",
            async () => {
                const originalCreate = Incident.create;
                let savedPayload;

                Incident.create = async (payload) => {
                    savedPayload = payload;

                    return {
                        _id: "507f1f77bcf86cd799439011",
                        ...payload,
                    };
                };

                try {
                    const response = await request(server, {
                        method: "POST",
                        path: "/api/incidents",
                        body: {
                            title: "Database unavailable",
                            description:
                                "Primary database cannot be reached",
                            priority: "High",
                        },
                    });

                    assert.equal(response.status, 201);

                    assert.deepEqual(savedPayload, {
                        title: "Database unavailable",
                        description:
                            "Primary database cannot be reached",
                        priority: "High",
                    });
                } finally {
                    Incident.create = originalCreate;
                }
            }
        );

        await t.test(
            "rejects unknown and invalid fields before persistence",
            async () => {
                const originalCreate = Incident.create;
                let called = false;

                Incident.create = async () => {
                    called = true;
                    throw new Error("should not reach persistence");
                };

                try {
                    const extraField = await request(server, {
                        method: "POST",
                        path: "/api/incidents",
                        body: {
                            title: "Database unavailable",
                            description:
                                "Primary database cannot be reached",
                            isAdmin: true,
                        },
                    });

                    const invalidEnum = await request(server, {
                        method: "POST",
                        path: "/api/incidents",
                        body: {
                            title: "Database unavailable",
                            description:
                                "Primary database cannot be reached",
                            priority: "Urgent",
                        },
                    });

                    const missingRequired = await request(server, {
                        method: "POST",
                        path: "/api/incidents",
                        body: {
                            title: "Database unavailable",
                        },
                    });

                    assert.equal(extraField.status, 400);
                    assert.equal(invalidEnum.status, 400);
                    assert.equal(missingRequired.status, 400);
                    assert.equal(called, false);
                } finally {
                    Incident.create = originalCreate;
                }
            }
        );

        await t.test(
            "rejects malformed IDs and invalid JSON with safe JSON errors",
            async () => {
                const invalidId = await request(server, {
                    path: "/api/incidents/not-an-object-id",
                });

                const malformedJson = await request(server, {
                    method: "POST",
                    path: "/api/incidents",
                    rawBody: "{",
                });

                assert.equal(invalidId.status, 400);

                assert.deepEqual(invalidId.body, {
                    success: false,
                    message: "Invalid incident ID",
                });

                assert.equal(malformedJson.status, 400);

                assert.deepEqual(malformedJson.body, {
                    success: false,
                    message: "Invalid JSON request body",
                });
            }
        );

        await t.test(
            "does not expose unexpected database errors",
            async () => {
                const originalFind = Incident.find;

                Incident.find = () => {
                    throw new Error(
                        "private database connection detail"
                    );
                };

                try {
                    const response = await request(server, {
                        path: "/api/incidents",
                    });

                    assert.equal(response.status, 500);

                    assert.deepEqual(response.body, {
                        success: false,
                        message: "Internal server error",
                    });
                } finally {
                    Incident.find = originalFind;
                }
            }
        );
    } finally {
        await closeServer(server);
    }
});

test(
    "incident model enforces string length constraints",
    async () => {
        const incident = new Incident({
            title: "  ",
            description: "",
            assignedTo: "x".repeat(101),
        });

        let error;

        try {
            await incident.validate();
        } catch (validationError) {
            error = validationError;
        }

        assert.ok(error);
        assert.ok(error.errors.title);
        assert.ok(error.errors.description);
        assert.ok(error.errors.assignedTo);
    }
);
