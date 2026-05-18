const express = require("express");
const {
    createLead,
    deleteLead,
    getLeads,
    updateLeadStatus,
} = require("../controllers/leadController");

const router = express.Router();

router.post("/", createLead);
router.get("/", getLeads);
router.put("/:id", updateLeadStatus);
router.delete("/:id", deleteLead);

module.exports = router;
