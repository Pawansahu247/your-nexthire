import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true, minLength: 3, maxLength: 100 },
  description: { type: String, required: true, minLength: 10 },
  category: { type: String, required: true },
  country: { type: String, required: true },
  city: { type: String, required: true },
  location: { type: String, required: true },
  jobType: { type: String, required: true, enum: ["Full-Time", "Part-Time", "Remote", "Internship", "Contract"] },
  fixedSalary: { type: Number },
  salaryFrom: { type: Number },
  salaryTo: { type: Number },
  expired: { type: Boolean, default: false },
  postedBy: { type: mongoose.Schema.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now },
});

export const Job = mongoose.model("Job", jobSchema);
