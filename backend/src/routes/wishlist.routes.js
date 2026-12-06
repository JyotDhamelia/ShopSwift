const express = require("express");
const prisma = require("../config/prisma");
const { AppError, sendSuccess, asyncHandler } = require("../utils/apiResponse");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const items = await prisma.wishlistItem.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
      include: {
        product: {
          select: { id: true, title: true, price: true, stock: true, imageUrl: true },
        },
      },
    });
    return sendSuccess(res, { data: items, meta: { total: items.length } });
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const productId = Number(req.body.productId);
    if (!Number.isInteger(productId)) throw new AppError("Invalid product ID.", 400);

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new AppError("Product not found.", 404);

    const existing = await prisma.wishlistItem.findUnique({
      where: { userId_productId: { userId: req.user.id, productId } },
    });
    if (existing) {
      return sendSuccess(res, { message: "Already in your wishlist.", data: existing });
    }

    const item = await prisma.wishlistItem.create({
      data: { userId: req.user.id, productId },
    });

    return sendSuccess(res, {
      statusCode: 201,
      message: "Added to wishlist.",
      data: item,
    });
  })
);

router.post(
  "/:id/move-to-cart",
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError("Invalid wishlist item ID.", 400);

    const wishlistItem = await prisma.wishlistItem.findFirst({
      where: { id, userId: req.user.id },
      include: { product: true },
    });
    if (!wishlistItem) throw new AppError("Wishlist item not found.", 404);
    if (wishlistItem.product.stock <= 0) {
      throw new AppError("This product is currently out of stock.", 400);
    }

    await prisma.$transaction(async (tx) => {
      const existingCart = await tx.cartItem.findUnique({
        where: {
          userId_productId: { userId: req.user.id, productId: wishlistItem.productId },
        },
      });
      const nextQty = (existingCart ? existingCart.quantity : 0) + 1;
      if (nextQty > wishlistItem.product.stock) {
        throw new AppError(`Only ${wishlistItem.product.stock} unit(s) available.`, 400);
      }

      await tx.cartItem.upsert({
        where: {
          userId_productId: { userId: req.user.id, productId: wishlistItem.productId },
        },
        update: { quantity: nextQty },
        create: { userId: req.user.id, productId: wishlistItem.productId, quantity: 1 },
      });

      await tx.wishlistItem.delete({ where: { id: wishlistItem.id } });
    });

    return sendSuccess(res, { message: "Moved to cart." });
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError("Invalid wishlist item ID.", 400);

    const existing = await prisma.wishlistItem.findFirst({
      where: { id, userId: req.user.id },
    });
    if (!existing) throw new AppError("Wishlist item not found.", 404);

    await prisma.wishlistItem.delete({ where: { id } });
    return sendSuccess(res, { message: "Removed from wishlist." });
  })
);

module.exports = router;
