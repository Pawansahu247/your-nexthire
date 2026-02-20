class ErrorHandler extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const errorMiddleware = (err, req, res, next) => {
  err.message = err.message || "Internal Server Error";
  err.statusCode = err.statusCode || 500;

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    err = new ErrorHandler(`${field} already registered`, 400);
  }
  if (err.name === "JsonWebTokenError") err = new ErrorHandler("Invalid token, please login again", 401);
  if (err.name === "TokenExpiredError") err = new ErrorHandler("Token expired, please login again", 401);
  if (err.name === "CastError") err = new ErrorHandler(`Invalid ${err.path}`, 400);

  return res.status(err.statusCode).json({ success: false, message: err.message });
};

export default ErrorHandler;
