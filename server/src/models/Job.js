
import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    // Job owner
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Company information
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },

    role: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
    },

    location: {
      type: String,
      required: [true, "Job location is required"],
      trim: true,
    },

    skills: {
      type: [String],
      default: [],
    },

    experience: {
      type: String,
      required: [true, "Experience is required"],
      trim: true,
    },

    batch: {
      type: String,
      trim: true,
    },

    ctc: {
      type: String,
      trim: true,
    },

    // Application information
    applyLink: {
      type: String,
      trim: true,
    },

    jobDescription: {
      type: String,
      trim: true,
    },

    appliedDate: {
      type: Date,
    },

    deadline: {
      type: Date,
    },

    // Manually selected status
    status: {
      type: String,
      enum: ["SAVED", "APPLIED", "INTERVIEWING", "REJECTED"],
      required: [true, "Job status is required"],
    },
  },
  {
    timestamps: true,
  }
);

const Job = mongoose.model("Job", jobSchema);

export default Job;
