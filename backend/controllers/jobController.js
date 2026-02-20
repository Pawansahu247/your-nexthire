import { Job } from "../models/jobModel.js";
import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/error.js";

// GET ALL JOBS (public)
export const getAllJobs = catchAsyncErrors(async (req, res, next) => {
  const { keyword, category, jobType, country } = req.query;
  const query = { expired: false };

  if (keyword) query.title = { $regex: keyword, $options: "i" };
  if (category) query.category = category;
  if (jobType) query.jobType = jobType;
  if (country) query.country = country;

  const jobs = await Job.find(query).populate("postedBy", "name avatar");
  res.status(200).json({ success: true, jobs });
});

// GET SINGLE JOB
export const getSingleJob = catchAsyncErrors(async (req, res, next) => {
  const job = await Job.findById(req.params.id).populate("postedBy", "name avatar email");
  if (!job) return next(new ErrorHandler("Job not found", 404));
  res.status(200).json({ success: true, job });
});

// GET MY JOBS (employer)
export const getMyJobs = catchAsyncErrors(async (req, res, next) => {
  const jobs = await Job.find({ postedBy: req.user.id });
  res.status(200).json({ success: true, jobs });
});

// POST JOB
export const postJob = catchAsyncErrors(async (req, res, next) => {
  const { title, description, category, country, city, location, jobType, fixedSalary, salaryFrom, salaryTo } = req.body;
  if (!title || !description || !category || !country || !city || !location || !jobType)
    return next(new ErrorHandler("Please fill all required fields", 400));

  if (!fixedSalary && (!salaryFrom || !salaryTo))
    return next(new ErrorHandler("Please provide either fixed salary or salary range", 400));

  const job = await Job.create({
    title, description, category, country, city, location, jobType,
    fixedSalary, salaryFrom, salaryTo,
    postedBy: req.user.id,
  });

  res.status(201).json({ success: true, message: "Job posted successfully!", job });
});

// UPDATE JOB
export const updateJob = catchAsyncErrors(async (req, res, next) => {
  let job = await Job.findById(req.params.id);
  if (!job) return next(new ErrorHandler("Job not found", 404));
  if (job.postedBy.toString() !== req.user.id)
    return next(new ErrorHandler("Not authorized to update this job", 403));

  job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.status(200).json({ success: true, message: "Job updated!", job });
});

// DELETE JOB
export const deleteJob = catchAsyncErrors(async (req, res, next) => {
  const job = await Job.findById(req.params.id);
  if (!job) return next(new ErrorHandler("Job not found", 404));
  if (job.postedBy.toString() !== req.user.id)
    return next(new ErrorHandler("Not authorized to delete this job", 403));

  await job.deleteOne();
  res.status(200).json({ success: true, message: "Job deleted successfully!" });
});
