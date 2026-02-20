import { Application } from "../models/applicationModel.js";
import { Job } from "../models/jobModel.js";
import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/error.js";
import cloudinary from "cloudinary";

// APPLY FOR JOB (Job Seeker)
export const applyForJob = catchAsyncErrors(async (req, res, next) => {
  const { name, email, phone, address, coverLetter } = req.body;
  if (!name || !email || !phone || !address || !coverLetter)
    return next(new ErrorHandler("Please fill all fields", 400));

  if (!req.files || !req.files.resume)
    return next(new ErrorHandler("Please upload your resume", 400));

  const job = await Job.findById(req.params.jobId);
  if (!job) return next(new ErrorHandler("Job not found", 404));
  if (job.expired) return next(new ErrorHandler("This job is no longer accepting applications", 400));

  // Check already applied
  const alreadyApplied = await Application.findOne({
    "applicantID.user": req.user.id,
    jobID: req.params.jobId,
  });
  if (alreadyApplied) return next(new ErrorHandler("You have already applied for this job", 400));

  const result = await cloudinary.v2.uploader.upload(req.files.resume.tempFilePath, {
    folder: "CareerConnect_Resumes",
  });

  const application = await Application.create({
    name, email, phone, address, coverLetter,
    resume: { public_id: result.public_id, url: result.secure_url },
    applicantID: { user: req.user.id, role: "Job Seeker" },
    employerID: { user: job.postedBy, role: "Employer" },
    jobID: req.params.jobId,
  });

  res.status(201).json({ success: true, message: "Application submitted successfully!", application });
});

// GET EMPLOYER APPLICATIONS (Employer)
export const getEmployerApplications = catchAsyncErrors(async (req, res, next) => {
  const applications = await Application.find({ "employerID.user": req.user.id })
    .populate("jobID", "title city").populate("applicantID.user", "name avatar");
  res.status(200).json({ success: true, applications });
});

// GET MY APPLICATIONS (Job Seeker)
export const getMyApplications = catchAsyncErrors(async (req, res, next) => {
  const applications = await Application.find({ "applicantID.user": req.user.id })
    .populate("jobID", "title city category").populate("employerID.user", "name");
  res.status(200).json({ success: true, applications });
});

// DELETE APPLICATION (Job Seeker)
export const deleteApplication = catchAsyncErrors(async (req, res, next) => {
  const application = await Application.findById(req.params.id);
  if (!application) return next(new ErrorHandler("Application not found", 404));
  if (application.applicantID.user.toString() !== req.user.id)
    return next(new ErrorHandler("Not authorized", 403));

  await cloudinary.v2.uploader.destroy(application.resume.public_id);
  await application.deleteOne();
  res.status(200).json({ success: true, message: "Application withdrawn successfully!" });
});
