const express = require("express");
const bcrypt = require("bcryptjs");
const prisma = require("../config/prisma");
const { AppError, sendSuccess, asyncHandler } = require("../utils/apiResponse");
const { signToken, requireAuth } = require("../middleware/auth");

const router = express.Router();

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    mobile: user.mobile,
    role: user.role,
    createdAt: user.createdAt,
  };
}

router.post(
  "/register",
  asyncHandler(async (req, res) => {
    const { name, email, mobile, password } = req.body;
    if (!email || !password) {
      throw new AppError("Email and password are required.", 400);
    }
    if (String(password).length < 6) {
      throw new AppError("Password must be at least 6 characters.", 400);
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (existing) {
      throw new AppError("An account with this email already exists.", 409);
    }

    const passwordHash = await bcrypt.hash(String(password), 10);
    const user = await prisma.user.create({
      data: {
        name: (name && String(name).trim()) || normalizedEmail.split("@")[0],
        email: normalizedEmail,
        mobile: mobile ? String(mobile).trim() : "",
        passwordHash,
        role: "customer",
      },
    });

    const token = signToken(user);
    return sendSuccess(res, {
      statusCode: 201,
      message: "Account created successfully.",
      data: { user: sanitizeUser(user), token },
    });
  })
);

router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new AppError("Email and password are required.", 400);
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (!user) {
      throw new AppError("Invalid email or password.", 401);
    }

    const matches = await bcrypt.compare(String(password), user.passwordHash);
    if (!matches) {
      throw new AppError("Invalid email or password.", 401);
    }

    const token = signToken(user);
    return sendSuccess(res, {
      message: "Logged in successfully.",
      data: { user: sanitizeUser(user), token },
    });
  })
);

router.post(
  "/admin/login",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new AppError("Email and password are required.", 400);
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (!user || user.role !== "admin") {
      throw new AppError("Invalid admin credentials.", 401);
    }

    const matches = await bcrypt.compare(String(password), user.passwordHash);
    if (!matches) {
      throw new AppError("Invalid admin credentials.", 401);
    }

    const token = signToken(user);
    return sendSuccess(res, {
      message: "Admin login successful.",
      data: { user: sanitizeUser(user), token },
    });
  })
);

router.get(
  "/me",
  requireAuth,
  asyncHandler(async (req, res) => {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) throw new AppError("User not found.", 404);
    return sendSuccess(res, { data: sanitizeUser(user) });
  })
);

router.patch(
  "/change-password",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      throw new AppError("Current password and new password are required.", 400);
    }
    if (String(newPassword).length < 6) {
      throw new AppError("New password must be at least 6 characters.", 400);
    }

    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) throw new AppError("User not found.", 404);

    const matches = await bcrypt.compare(String(currentPassword), user.passwordHash);
    if (!matches) {
      throw new AppError("Current password is incorrect.", 401);
    }

    const passwordHash = await bcrypt.hash(String(newPassword), 10);
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash },
    });

    return sendSuccess(res, { message: "Password updated successfully." });
  })
);

module.exports = router;
