
const mongoose = require("mongoose");

const incidentSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Incident title is required"],
            trim: true,
            minlength: 3,
            maxlength: 100
        },

        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true,
            minlength: 1,
            maxlength: 1000
        },

        priority: {
            type: String,
            required: true,
            enum: ["Low", "Medium", "High", "Critical"],
            default: "Medium"
        },

        status: {
            type: String,
            required: true,
            enum: ["Open", "In Progress", "Resolved"],
            default: "Open"
        },

        assignedTo: {
            type: String,
            trim: true,
            maxlength: 100,
            default: "Unassigned"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Incident", incidentSchema);
