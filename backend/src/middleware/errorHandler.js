const { sendError } = require("../utils/apiResponse");

function notFoundHandler(req, res) {
  return sendError(res, {
    statusCode: 404,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

function errorHandler(err, _req, res, _next) {
  if (err.code === "LIMIT_FILE_SIZE") {
    return sendError(res, { statusCode: 400, message: "Image size must be 5 MB or smaller." });
  }

  if (err.code === "P2002") {
    return sendError(res, { statusCode: 409, message: "A record with this value already exists." });
  }

  if (err.code === "P2025") {
    return sendError(res, { statusCode: 404, message: "Requested record was not found." });
  }

  if (err.code === "P1001" || err.code === "P2024") {
    return sendError(res, {
      statusCode: 503,
      message: "Database is waking up. Please retry in a moment.",
    });
  }

  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : "Something went wrong on the server.";

  if (statusCode >= 500) {
    console.error("Unhandled server error:", err);
  }

  return sendError(res, { statusCode, message });
}

module.exports = { notFoundHandler, errorHandler };
