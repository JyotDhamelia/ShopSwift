const express = require("express");
const prisma = require("../config/prisma");
const { uploadImageBuffer, deleteCloudinaryAsset } = require("../config/cloudinary");
const { AppError, sendSuccess, asyncHandler } = require("../utils/apiResponse");
const slugify = require("../utils/slugify");
const { requireAuth, requireAdmin } = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(48, Math.max(1, Number(req.query.limit) || 12));
    const search = req.query.search ? String(req.query.search).trim() : "";
    const categoryId = req.query.categoryId ? Number(req.query.categoryId) : null;
    const minPrice = req.query.minPrice !== undefined && req.query.minPrice !== "" ? Number(req.query.minPrice) : null;
    const maxPrice = req.query.maxPrice !== undefined && req.query.maxPrice !== "" ? Number(req.query.maxPrice) : null;
    const sort = String(req.query.sort || "newest");

    const where = { isActive: true };
    if (categoryId && Number.isInteger(categoryId)) where.categoryId = categoryId;
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }
    if (minPrice !== null || maxPrice !== null) {
      where.price = {};
      if (minPrice !== null && !Number.isNaN(minPrice)) where.price.gte = minPrice;
      if (maxPrice !== null && !Number.isNaN(maxPrice)) where.price.lte = maxPrice;
    }

    let orderBy = { createdAt: "desc" };
    if (sort === "price_asc") orderBy = { price: "asc" };
    else if (sort === "price_desc") orderBy = { price: "desc" };

    const [total, products] = await Promise.all([
      prisma.product.count({ where }),
      prisma.product.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        include: {
          category: { select: { id: true, title: true } },
          reviews: { select: { rating: true } },
        },
      }),
    ]);

    const enriched = products.map((p) => {
      const reviewCount = p.reviews.length;
      const avgRating = reviewCount
        ? Number((p.reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount).toFixed(1))
        : 0;
      const { reviews, ...rest } = p;
      return { ...rest, reviewCount, avgRating };
    });

    return sendSuccess(res, {
      data: enriched,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    });
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError("Invalid product ID.", 400);

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: { select: { id: true, title: true } },
        reviews: {
          orderBy: { createdAt: "desc" },
          include: { user: { select: { id: true, name: true } } },
        },
      },
    });
    if (!product) throw new AppError("Product not found.", 404);

    const reviewCount = product.reviews.length;
    const avgRating = reviewCount
      ? Number((product.reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount).toFixed(1))
      : 0;

    return sendSuccess(res, { data: { ...product, reviewCount, avgRating } });
  })
);

router.post(
  "/",
  requireAuth,
  requireAdmin,
  upload.single("image"),
  asyncHandler(async (req, res) => {
    const { categoryId, title, price, stock, description } = req.body;
    if (!categoryId || !title || price === undefined || !description) {
      throw new AppError("Category, title, price, and description are required.", 400);
    }

    const parsedCategoryId = Number(categoryId);
    const parsedPrice = Number(price);
    const parsedStock = Math.max(0, Number(stock || 0));

    if (!Number.isInteger(parsedCategoryId)) throw new AppError("Invalid category ID.", 400);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) throw new AppError("Invalid price.", 400);

    let uploaded = { url: "", publicId: "" };
    if (req.file) {
      uploaded = await uploadImageBuffer(req.file, "Shop-Swift/products");
    }

    const product = await prisma.product.create({
      data: {
        categoryId: parsedCategoryId,
        title: String(title).trim(),
        slug: slugify(title),
        price: Math.round(parsedPrice),
        stock: Math.round(parsedStock),
        description: String(description).trim(),
        imageUrl: uploaded.url,
        imagePublicId: uploaded.publicId,
      },
      include: { category: { select: { id: true, title: true } } },
    });

    return sendSuccess(res, {
      statusCode: 201,
      message: "Product created successfully.",
      data: product,
    });
  })
);

router.patch(
  "/:id",
  requireAuth,
  requireAdmin,
  upload.single("image"),
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError("Invalid product ID.", 400);

    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) throw new AppError("Product not found.", 404);

    const { categoryId, title, price, stock, description } = req.body;
    const updates = {};

    if (categoryId !== undefined) updates.categoryId = Number(categoryId);
    if (title !== undefined && String(title).trim()) updates.title = String(title).trim();
    if (price !== undefined) updates.price = Math.round(Number(price));
    if (stock !== undefined) updates.stock = Math.max(0, Math.round(Number(stock)));
    if (description !== undefined) updates.description = String(description).trim();

    if (req.file) {
      const uploaded = await uploadImageBuffer(req.file, "Shop-Swift/products");
      await deleteCloudinaryAsset(existing.imagePublicId);
      updates.imageUrl = uploaded.url;
      updates.imagePublicId = uploaded.publicId;
    }

    const updated = await prisma.product.update({
      where: { id },
      data: updates,
      include: { category: { select: { id: true, title: true } } },
    });

    return sendSuccess(res, {
      message: "Product updated successfully.",
      data: updated,
    });
  })
);

router.delete(
  "/:id",
  requireAuth,
  requireAdmin,
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError("Invalid product ID.", 400);

    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) throw new AppError("Product not found.", 404);

    await deleteCloudinaryAsset(existing.imagePublicId);
    await prisma.product.delete({ where: { id } });

    return sendSuccess(res, { message: "Product deleted successfully." });
  })
);

router.post(
  "/:id/reviews",
  requireAuth,
  asyncHandler(async (req, res) => {
    const productId = Number(req.params.id);
    const rating = Number(req.body.rating);
    const comment = req.body.comment ? String(req.body.comment).trim() : "";

    if (!Number.isInteger(productId)) throw new AppError("Invalid product ID.", 400);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new AppError("Rating must be between 1 and 5.", 400);
    }

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new AppError("Product not found.", 404);

    const review = await prisma.review.upsert({
      where: { userId_productId: { userId: req.user.id, productId } },
      update: { rating, comment },
      create: { userId: req.user.id, productId, rating, comment },
      include: { user: { select: { id: true, name: true } } },
    });

    return sendSuccess(res, {
      statusCode: 201,
      message: "Review submitted.",
      data: review,
    });
  })
);

module.exports = router;
