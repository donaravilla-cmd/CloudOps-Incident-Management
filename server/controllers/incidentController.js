
const Incident = require("../models/Incident");

// CREATE INCIDENT
const createIncident = async (req, res) => {
    try {
        const incident = await Incident.create(req.body);

        res.status(201).json({
            success: true,
            message: "Incident created successfully",
            data: incident
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL INCIDENTS
const getIncidents = async (req, res) => {
    try {
        const incidents = await Incident.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: incidents.length,
            data: incidents
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET SINGLE INCIDENT
const getIncidentById = async (req, res) => {
    try {
        const incident = await Incident.findById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        res.status(200).json({
            success: true,
            data: incident
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid incident ID"
        });
    }
};

// UPDATE INCIDENT
const updateIncident = async (req, res) => {
    try {
        const incident = await Incident.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Incident updated successfully",
            data: incident
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE INCIDENT
const deleteIncident = async (req, res) => {
    try {
        const incident = await Incident.findByIdAndDelete(
            req.params.id
        );

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Incident deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid incident ID"
        });
    }
};

module.exports = {
    createIncident,
    getIncidents,
    getIncidentById,
    updateIncident,
    deleteIncident
};
