const express = require("express");
const cors = require("cors");
const incidentRoutes = require("./routes/incidentRoutes");
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json({ limit: "100kb" }));
app.use("/api/incidents", incidentRoutes);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "CloudOps API is running!"
    });
});

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
