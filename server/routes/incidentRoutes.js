
const express = require("express");
const router = express.Router();

const {
    createIncident,
    getIncidents,
    getIncidentById,
    updateIncident,
    deleteIncident
} = require("../controllers/incidentController");
const {
    validateIncidentId,
    validateIncidentPayload
} = require("../middleware/incidentValidation");

router.post("/", validateIncidentPayload(), createIncident);
router.get("/", getIncidents);
router.get("/:id", validateIncidentId, getIncidentById);
router.put("/:id", validateIncidentId, validateIncidentPayload({ partial: true }), updateIncident);
router.delete("/:id", validateIncidentId, deleteIncident);

module.exports = router;
