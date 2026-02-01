const express = require("express");
const router = express.Router();
const { createRequirement, getAllRequirements } = require("../controllers/requirementController");

router.post("/create", createRequirement);
router.get("/all", getAllRequirements);

module.exports = router;
