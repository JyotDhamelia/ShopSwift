const express = require("express");
const prisma = require("../config/prisma");
const { AppError, sendSuccess, asyncHandler } = require("../utils/apiResponse");
const { requireAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

const VALID_STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { fullName, address1, address2, city, pincode, paymentMethod } = req.body;
    if (!fullName || !address1 || !city || !pincode) {
      throw new AppError("Full name, address, city, and pincode are required.", 400);
    }

    const order = await prisma.$transaction(async (tx) => {
      const cartItems = await tx.cartItem.findMany({
        where: { userId: req.user.id },
        include: { product: true },
      });
      if (cartItems.length === 0) {
        throw new AppError("Your cart is empty.", 400);
      }

      let totalAmount = 0;
      for (const item of cartItems) {
        if (item.quantity > item.product.stock) {
          throw new AppError(
            `Insufficient stock for "${item.product.title}". Available: ${item.product.stock}.`,
            400
          );
        }
        totalAmount += item.product.price * item.quantity;
      }

      const createdOrder = await tx.order.create({
        data: {
          userId: req.user.id,
          fullName: String(fullName).trim(),
          address1: String(address1).trim(),
          address2: address2 ? String(address2).trim() : "",
          city: String(city).trim(),
          pincode: String(pincode).trim(),
          totalAmount,
          status: "confirmed",
          paymentMethod: paymentMethod === "cod" ? "cod" : "card",
          items: {
            create: cartItems.map((item) => ({
              productId: item.productId,
              titleSnapshot: item.product.title,
              priceSnapshot: item.product.price,
              imageSnapshot: item.product.imageUrl || "",
              quantity: item.quantity,
            })),
          },
        },
        include: { items: true },
      });

      for (const item of cartItems) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      await tx.cartItem.deleteMany({ where: { userId: req.user.id } });
      return createdOrder;
    });

    return sendSuccess(res, {
      statusCode: 201,
      message: "Order placed successfully!",
      data: order,
    });
  })
);

router.get(
  "/my",
  asyncHandler(async (req, res) => {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
      include: { items: true },
    });

    return sendSuccess(res, { data: orders, meta: { total: orders.length } });
  })
);

router.get(
  "/",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const status = req.query.status ? String(req.query.status) : null;
    const where = status && VALID_STATUSES.includes(status) ? { status } : {};

    const orders = await prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { id: true, name: true, email: true, mobile: true } },
        items: true,
      },
    });

    return sendSuccess(res, { data: orders, meta: { total: orders.length } });
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError("Invalid order ID.", 400);

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true, mobile: true } },
        items: true,
      },
    });

    if (!order) throw new AppError("Order not found.", 404);
    if (req.user.role !== "admin" && order.userId !== req.user.id) {
      throw new AppError("You do not have permission to view this order.", 403);
    }

    return sendSuccess(res, { data: order });
  })
);

router.patch(
  "/:id/status",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const nextStatus = String(req.body.status || "");
    if (!Number.isInteger(id)) throw new AppError("Invalid order ID.", 400);
    if (!VALID_STATUSES.includes(nextStatus)) {
      throw new AppError(`Invalid status. Use one of: ${VALID_STATUSES.join(", ")}.`, 400);
    }

    const updated = await prisma.$transaction(async (tx) => {
      const existing = await tx.order.findUnique({
        where: { id },
        include: { items: true },
      });
      if (!existing) throw new AppError("Order not found.", 404);

      if (existing.status !== "cancelled" && nextStatus === "cancelled") {
        for (const item of existing.items) {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { increment: item.quantity } },
          });
        }
      }

      return tx.order.update({
        where: { id },
        data: { status: nextStatus },
        include: {
          user: { select: { id: true, name: true, email: true, mobile: true } },
          items: true,
        },
      });
    });

    return sendSuccess(res, { message: "Order status updated.", data: updated });
  })
);

module.exports = router;
