const Requirement = require("../models/Requirement");

exports.createRequirement = async (req, res) => {
    try {
        const { hireType, plannerDetails, performerDetails, crewDetails } = req.body;

        // Backend Validation Logic
        if (hireType === "planner" && !plannerDetails) {
            return res.status(400).json({ success: false, error: "plannerDetails are required for hireType 'planner'" });
        }
        if (hireType === "performer" && !performerDetails) {
            return res.status(400).json({ success: false, error: "performerDetails are required for hireType 'performer'" });
        }
        if (hireType === "crew" && !crewDetails) {
            return res.status(400).json({ success: false, error: "crewDetails are required for hireType 'crew'" });
        }

        const requirement = new Requirement(req.body);
        await requirement.save();

        // Emit real-time event
        req.app.get("io").emit("requirementCreated", requirement);

        res.status(201).json({ success: true, data: requirement });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

exports.getAllRequirements = async (req, res) => {
    try {
        const requirements = await Requirement.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: requirements });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
