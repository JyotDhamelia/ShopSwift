const jwt = require("jsonwebtoken");
const { AppError } = require("../utils/apiResponse");

const JWT_SECRET = process.env.JWT_SECRET || "dev-shopswift-secret-change-in-prod";

function signToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
}

function requireAuth(req, _res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) {
    return next(new AppError("Authentication required. Please log in.", 401));
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = {
      id: Number(decoded.sub),
      email: decoded.email,
      role: decoded.role,
    };
    return next();
  } catch {
    return next(new AppError("Invalid or expired session. Please log in again.", 401));
  }
}

function requireAdmin(req, _res, next) {
  if (!req.user || req.user.role !== "admin") {
    return next(new AppError("Admin access required.", 403));
  }
  return next();
}

module.exports = { signToken, requireAuth, requireAdmin };
