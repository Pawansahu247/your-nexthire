import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: Number, required: true },
  address: { type: String, required: true },
  coverLetter: { type: String, required: true },
  resume: {
    public_id: { type: String, required: true },
    url: { type: String, required: true },
  },
  applicantID: {
    user: { type: mongoose.Schema.ObjectId, ref: "User", required: true },
    role: { type: String, enum: ["Job Seeker"], required: true },
  },
  employerID: {
    user: { type: mongoose.Schema.ObjectId, ref: "User", required: true },
    role: { type: String, enum: ["Employer"], required: true },
  },
  jobID: { type: mongoose.Schema.ObjectId, ref: "Job", required: true },
  createdAt: { type: Date, default: Date.now },
});

export const Application = mongoose.model("Application", applicationSchema);
