const express = require("express");
const prisma = require("../config/prisma");
const { AppError, sendSuccess, asyncHandler } = require("../utils/apiResponse");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

async function buildCartResponse(userId) {
  const items = await prisma.cartItem.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      product: {
        select: { id: true, title: true, price: true, stock: true, imageUrl: true },
      },
    },
  });

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  return { items, subtotal, itemCount: items.reduce((sum, item) => sum + item.quantity, 0) };
}

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const cart = await buildCartResponse(req.user.id);
    return sendSuccess(res, { data: cart });
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const productId = Number(req.body.productId);
    const quantity = Math.max(1, Number(req.body.quantity || 1));

    if (!Number.isInteger(productId)) throw new AppError("Invalid product ID.", 400);

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new AppError("Product not found.", 404);
    if (product.stock <= 0) throw new AppError("This product is currently out of stock.", 400);

    const existing = await prisma.cartItem.findUnique({
      where: { userId_productId: { userId: req.user.id, productId } },
    });

    const nextQty = (existing ? existing.quantity : 0) + quantity;
    if (nextQty > product.stock) {
      throw new AppError(`Only ${product.stock} unit(s) available in stock.`, 400);
    }

    await prisma.cartItem.upsert({
      where: { userId_productId: { userId: req.user.id, productId } },
      update: { quantity: nextQty },
      create: { userId: req.user.id, productId, quantity },
    });

    const cart = await buildCartResponse(req.user.id);
    return sendSuccess(res, {
      statusCode: 201,
      message: "Added to cart.",
      data: cart,
    });
  })
);

router.patch(
  "/:id",
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const quantity = Number(req.body.quantity);

    if (!Number.isInteger(id)) throw new AppError("Invalid cart item ID.", 400);
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new AppError("Quantity must be at least 1.", 400);
    }

    const item = await prisma.cartItem.findFirst({
      where: { id, userId: req.user.id },
      include: { product: true },
    });
    if (!item) throw new AppError("Cart item not found.", 404);
    if (quantity > item.product.stock) {
      throw new AppError(`Only ${item.product.stock} unit(s) available in stock.`, 400);
    }

    await prisma.cartItem.update({ where: { id }, data: { quantity } });
    const cart = await buildCartResponse(req.user.id);
    return sendSuccess(res, { message: "Cart updated.", data: cart });
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError("Invalid cart item ID.", 400);

    const existing = await prisma.cartItem.findFirst({
      where: { id, userId: req.user.id },
    });
    if (!existing) throw new AppError("Cart item not found.", 404);

    await prisma.cartItem.delete({ where: { id } });
    const cart = await buildCartResponse(req.user.id);
    return sendSuccess(res, { message: "Removed from cart.", data: cart });
  })
);

module.exports = router;
