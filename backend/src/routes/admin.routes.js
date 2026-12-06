const express = require("express");
const prisma = require("../config/prisma");
const { AppError, sendSuccess, asyncHandler } = require("../utils/apiResponse");
const { requireAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth, requireAdmin);

router.get(
  "/stats",
  asyncHandler(async (_req, res) => {
    const [categories, products, customers, orders, revenueAgg, lowStock] = await Promise.all([
      prisma.category.count(),
      prisma.product.count(),
      prisma.user.count({ where: { role: "customer" } }),
      prisma.order.count(),
      prisma.order.aggregate({
        where: { status: { not: "cancelled" } },
        _sum: { totalAmount: true },
      }),
      prisma.product.findMany({
        where: { stock: { lte: 5 } },
        orderBy: { stock: "asc" },
        take: 5,
        select: { id: true, title: true, stock: true, price: true },
      }),
    ]);

    return sendSuccess(res, {
      data: {
        categories,
        products,
        customers,
        orders,
        revenue: revenueAgg._sum.totalAmount || 0,
        lowStock,
      },
    });
  })
);

router.get(
  "/users",
  asyncHandler(async (_req, res) => {
    const users = await prisma.user.findMany({
      where: { role: "customer" },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        mobile: true,
        createdAt: true,
        _count: { select: { orders: true } },
      },
    });

    return sendSuccess(res, { data: users, meta: { total: users.length } });
  })
);

router.get(
  "/users/:id",
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError("Invalid user ID.", 400);

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        mobile: true,
        role: true,
        createdAt: true,
        orders: {
          orderBy: { createdAt: "desc" },
          take: 10,
          select: { id: true, totalAmount: true, status: true, createdAt: true },
        },
      },
    });

    if (!user) throw new AppError("User not found.", 404);
    return sendSuccess(res, { data: user });
  })
);

module.exports = router;
