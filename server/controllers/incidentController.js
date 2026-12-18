const Incident = require("../models/Incident");

const createIncident = async (req, res) => {
    const incident = await Incident.create(req.body);

    res.status(201).json({
        success: true,
        message: "Incident created successfully",
        data: incident
    });
};

const getIncidents = async (req, res) => {
    const incidents = await Incident.find().sort({
        createdAt: -1
    });

    res.status(200).json({
        success: true,
        count: incidents.length,
        data: incidents
    });
};

const getIncidentById = async (req, res) => {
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
};

const updateIncident = async (req, res) => {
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
};

const deleteIncident = async (req, res) => {
    const incident = await Incident.findByIdAndDelete(req.params.id);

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
};

module.exports = {
    createIncident,
    getIncidents,
    getIncidentById,
    updateIncident,
    deleteIncident
};
