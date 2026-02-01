const mongoose = require("mongoose");

const RequirementSchema = new mongoose.Schema({
  eventDetails: {
    name: { type: String, required: true },
    type: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    location: { type: String, required: true },
    venue: { type: String },
  },
  hireType: {
    type: String,
    enum: ["planner", "performer", "crew"],
    required: true,
  },
  plannerDetails: {
    budget: Number,
    planningType: String,
    experienceLevel: String,
  },
  performerDetails: {
    category: String,
    genre: String,
    durationHours: Number,
  },
  crewDetails: {
    crewType: String,
    quantity: Number,
    equipmentRequired: Boolean,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Requirement", RequirementSchema);
