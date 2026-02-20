import jwt from "jsonwebtoken";
import { User } from "../models/userModel.js";
import { catchAsyncErrors } from "./catchAsyncErrors.js";
import ErrorHandler from "./error.js";

export const isAuthenticated = catchAsyncErrors(async (req, res, next) => {
  const { token } = req.cookies;
  if (!token) return next(new ErrorHandler("Please login to continue", 401));
  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
  req.user = await User.findById(decoded.id);
  if (!req.user) return next(new ErrorHandler("User not found", 404));
  next();
});

export const isEmployer = (req, res, next) => {
  if (req.user.role !== "Employer")
    return next(new ErrorHandler("Only employers can access this", 403));
  next();
};
