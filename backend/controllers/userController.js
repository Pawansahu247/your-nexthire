import { User } from "../models/userModel.js";
import { sendEmail } from "../utils/sendEmail.js";
import { sendToken } from "../utils/sendToken.js";
import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/error.js";
import cloudinary from "cloudinary";
import crypto from "crypto";

// REGISTER
export const register = catchAsyncErrors(async (req, res, next) => {
  const { name, email, phone, password, role } = req.body;
  if (!name || !email || !phone || !password || !role)
    return next(new ErrorHandler("Please fill all fields", 400));

  let avatarData = { public_id: "default", url: "/default-avatar.png" };
  if (req.files && req.files.avatar) {
    const result = await cloudinary.v2.uploader.upload(req.files.avatar.tempFilePath, {
      folder: "NextHire_Avatars",
    });
    avatarData = { public_id: result.public_id, url: result.secure_url };
  }

  const existing = await User.findOne({ email });
  if (existing && existing.isVerified)
    return next(new ErrorHandler("Email already registered. Please login.", 400));

  let user;
  if (existing && !existing.isVerified) {
    existing.name = name; existing.phone = phone;
    existing.password = password; existing.role = role;
    existing.avatar = avatarData;
    user = existing;
  } else {
    user = new User({ name, email, phone, password, role, avatar: avatarData });
  }

  const otp = user.generateOTP();
  await user.save();

  try {
    await sendEmail({
      email,
      subject: "NextHire – Verify Your Email",
      html: `
        <div style="font-family:Arial,sans-serif;max-width:500px;margin:auto;padding:32px;border:1px solid #e2e8f0;border-radius:12px;">
          <h2 style="color:#2563eb;margin-bottom:4px;">NextHire</h2>
          <h3 style="color:#1e293b;">Email Verification</h3>
          <p>Hi <strong>${name}</strong>, use the OTP below to verify your account.</p>
          <div style="background:#f1f5f9;border-radius:10px;padding:20px;text-align:center;margin:24px 0;">
            <span style="font-size:40px;font-weight:800;letter-spacing:14px;color:#2563eb;">${otp}</span>
          </div>
          <p style="color:#64748b;font-size:13px;">Expires in <strong>10 minutes</strong>. Do not share this OTP.</p>
        </div>`,
    });
    res.status(200).json({ success: true, message: `OTP sent to ${email}` });
  } catch (err) {
    user.otp = undefined; user.otpExpire = undefined;
    await user.save();
    return next(new ErrorHandler("Failed to send OTP. Check SMTP config.", 500));
  }
});

// VERIFY OTP
export const verifyOTP = catchAsyncErrors(async (req, res, next) => {
  const { email, otp } = req.body;
  if (!email || !otp) return next(new ErrorHandler("Email and OTP required", 400));

  const user = await User.findOne({ email });
  if (!user) return next(new ErrorHandler("User not found", 404));
  if (user.isVerified) return next(new ErrorHandler("Already verified. Please login.", 400));
  if (user.otp !== otp) return next(new ErrorHandler("Invalid OTP", 400));
  if (user.otpExpire < Date.now()) return next(new ErrorHandler("OTP expired. Register again.", 400));

  user.isVerified = true;
  user.otp = undefined;
  user.otpExpire = undefined;
  await user.save();

  sendToken(user, 201, res, "Email verified! Welcome to NextHire 🎉");
});

// RESEND OTP
export const resendOTP = catchAsyncErrors(async (req, res, next) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return next(new ErrorHandler("No account with this email", 404));
  if (user.isVerified) return next(new ErrorHandler("Already verified", 400));

  const otp = user.generateOTP();
  await user.save();

  try {
    await sendEmail({
      email,
      subject: "NextHire – Resend OTP",
      html: `<div style="font-family:Arial,sans-serif;max-width:500px;margin:auto;padding:32px;border:1px solid #e2e8f0;border-radius:12px;">
        <h2 style="color:#2563eb;">NextHire</h2>
        <p>Your new OTP:</p>
        <div style="background:#f1f5f9;border-radius:10px;padding:20px;text-align:center;margin:20px 0;">
          <span style="font-size:40px;font-weight:800;letter-spacing:14px;color:#2563eb;">${otp}</span>
        </div>
        <p style="color:#64748b;font-size:13px;">Expires in 10 minutes.</p>
      </div>`,
    });
    res.status(200).json({ success: true, message: "New OTP sent!" });
  } catch (err) {
    return next(new ErrorHandler("Failed to send OTP", 500));
  }
});

// LOGIN
export const login = catchAsyncErrors(async (req, res, next) => {
  const { email, password, role } = req.body;
  if (!email || !password || !role)
    return next(new ErrorHandler("Please provide email, password and role", 400));

  const user = await User.findOne({ email }).select("+password");
  if (!user) return next(new ErrorHandler("Invalid email or password", 401));
  if (!user.isVerified) return next(new ErrorHandler("Please verify your email first", 401));

  const isMatch = await user.comparePassword(password);
  if (!isMatch) return next(new ErrorHandler("Invalid email or password", 401));
  if (user.role !== role) return next(new ErrorHandler(`You registered as ${user.role}`, 400));

  sendToken(user, 200, res, `Welcome back, ${user.name}!`);
});

// LOGOUT
export const logout = catchAsyncErrors(async (req, res, next) => {
  res.cookie("token", "", { expires: new Date(Date.now()), httpOnly: true })
    .status(200).json({ success: true, message: "Logged out successfully" });
});

// GET MY PROFILE
export const getMyProfile = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findById(req.user.id);
  res.status(200).json({ success: true, user });
});

// FORGOT PASSWORD
export const forgotPassword = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return next(new ErrorHandler("No account with this email", 404));

  const resetToken = user.getResetPasswordToken();
  await user.save({ validateBeforeSave: false });

  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

  try {
    await sendEmail({
      email: user.email,
      subject: "NextHire – Password Reset",
      html: `<div style="font-family:Arial,sans-serif;max-width:500px;margin:auto;padding:32px;border:1px solid #e2e8f0;border-radius:12px;">
        <h2 style="color:#2563eb;">NextHire</h2>
        <h3>Reset Your Password</h3>
        <p>Hi <strong>${user.name}</strong>, click below to reset your password. Link expires in <strong>15 minutes</strong>.</p>
        <div style="text-align:center;margin:28px 0;">
          <a href="${resetUrl}" style="background:#2563eb;color:#fff;padding:14px 32px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:15px;">Reset Password</a>
        </div>
        <p style="color:#64748b;font-size:12px;">If you didn't request this, ignore this email.</p>
      </div>`,
    });
    res.status(200).json({ success: true, message: `Reset link sent to ${user.email}` });
  } catch (err) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save({ validateBeforeSave: false });
    return next(new ErrorHandler("Failed to send email. Try again.", 500));
  }
});

// RESET PASSWORD
export const resetPassword = catchAsyncErrors(async (req, res, next) => {
  const resetPasswordToken = crypto.createHash("sha256").update(req.params.token).digest("hex");
  const user = await User.findOne({
    resetPasswordToken,
    resetPasswordExpire: { $gt: Date.now() },
  });
  if (!user) return next(new ErrorHandler("Reset link invalid or expired", 400));
  if (req.body.password !== req.body.confirmPassword)
    return next(new ErrorHandler("Passwords do not match", 400));

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();

  sendToken(user, 200, res, "Password reset successfully!");
});
