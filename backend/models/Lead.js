const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [/^\d{10}$/, "Phone number must be exactly 10 digits"],
      index: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
      index: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      index: true,
    },
    propertyType: {
      type: String,
      required: [true, "Property type is required"],
      enum: ["Residential", "Commercial", "Industrial"],
    },
    systemSize: {
      type: Number,
      required: [true, "Estimated system size is required"],
      min: [1, "System size must be at least 1 kW"],
      max: [100, "System size cannot exceed 100 kW"],
    },
    source: {
      type: String,
      required: [true, "Lead source is required"],
      enum: ["Website", "Referral", "Walk-in", "Social Media"],
    },
    status: {
      type: String,
      enum: [
        "New Lead",
        "Contacted",
        "Site Visit Scheduled",
        "Proposal Sent",
        "Won",
        "Lost",
      ],
      default: "New Lead",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Lead", leadSchema);
