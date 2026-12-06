class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

function sendSuccess(res, { statusCode = 200, message = "OK", data = null, meta = undefined } = {}) {
  const payload = { success: true, message, data };
  if (meta !== undefined) payload.meta = meta;
  return res.status(statusCode).json(payload);
}

function sendError(res, { statusCode = 500, message = "Internal server error" } = {}) {
  return res.status(statusCode).json({ success: false, message, data: null });
}

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

module.exports = { AppError, sendSuccess, sendError, asyncHandler };
