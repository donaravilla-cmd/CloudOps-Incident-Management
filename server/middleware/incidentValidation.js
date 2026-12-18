const mongoose = require("mongoose");
const { ApiError } = require("./errorHandler");

const allowedFields = new Set([
    "title",
    "description",
    "priority",
    "status",
    "assignedTo"
]);

const priorities = new Set(["Low", "Medium", "High", "Critical"]);
const statuses = new Set(["Open", "In Progress", "Resolved"]);

const validateIncidentPayload = ({ partial = false } = {}) => (req, res, next) => {
    const body = req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return next(new ApiError(400, "Request body must be an object"));
    }

    const fields = Object.keys(body);
    if (fields.length === 0 || fields.some((field) => !allowedFields.has(field))) {
        return next(new ApiError(400, "Invalid incident fields"));
    }

    const requiredFields = partial ? [] : ["title", "description"];
    if (requiredFields.some((field) => !Object.prototype.hasOwnProperty.call(body, field))) {
        return next(new ApiError(400, "Title and description are required"));
    }

    const limits = {
        title: 100,
        description: 1000,
        assignedTo: 100
    };

    for (const [field, value] of Object.entries(body)) {
        if (field === "priority" && !priorities.has(value)) {
            return next(new ApiError(400, "Invalid incident data"));
        }

        if (field === "status" && !statuses.has(value)) {
            return next(new ApiError(400, "Invalid incident data"));
        }

        if (field in limits) {
            if (typeof value !== "string") {
                return next(new ApiError(400, "Invalid incident data"));
            }

            const trimmedLength = value.trim().length;
            if (field === "title" && (trimmedLength < 3 || trimmedLength > limits[field])) {
                return next(new ApiError(400, "Invalid incident data"));
            }
            if (field === "description" && (trimmedLength < 1 || trimmedLength > limits[field])) {
                return next(new ApiError(400, "Invalid incident data"));
            }
            if (field === "assignedTo" && value.trim().length > limits[field]) {
                return next(new ApiError(400, "Invalid incident data"));
            }
        }
    }

    next();
};

const validateIncidentId = (req, res, next) => {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
        return next(new ApiError(400, "Invalid incident ID"));
    }

    next();
};

module.exports = {
    validateIncidentPayload,
    validateIncidentId
};
