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
    const liveOnly = req.query.liveOnly === "true";
    const where = liveOnly ? { isLive: true } : {};

    const categories = await prisma.category.findMany({
      where,
      orderBy: { id: "asc" },
      include: { _count: { select: { products: true } } },
    });

    return sendSuccess(res, {
      data: categories,
      meta: { total: categories.length },
    });
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError("Invalid category ID.", 400);

    const category = await prisma.category.findUnique({ where: { id } });
    if (!category) throw new AppError("Category not found.", 404);

    return sendSuccess(res, { data: category });
  })
);

router.post(
  "/",
  requireAuth,
  requireAdmin,
  upload.single("image"),
  asyncHandler(async (req, res) => {
    const { title, isLive } = req.body;
    if (!title || !String(title).trim()) {
      throw new AppError("Category title is required.", 400);
    }

    let uploaded = { url: "", publicId: "" };
    if (req.file) {
      uploaded = await uploadImageBuffer(req.file, "Shop-Swift/categories");
    }

    const category = await prisma.category.create({
      data: {
        title: String(title).trim(),
        slug: slugify(title),
        imageUrl: uploaded.url,
        imagePublicId: uploaded.publicId,
        isLive: isLive === undefined ? true : String(isLive) === "true" || String(isLive) === "1",
      },
    });

    return sendSuccess(res, {
      statusCode: 201,
      message: "Category created successfully.",
      data: category,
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
    if (!Number.isInteger(id)) throw new AppError("Invalid category ID.", 400);

    const existing = await prisma.category.findUnique({ where: { id } });
    if (!existing) throw new AppError("Category not found.", 404);

    const { title, isLive } = req.body;
    const updates = {};

    if (title !== undefined && String(title).trim()) {
      updates.title = String(title).trim();
    }
    if (isLive !== undefined) {
      updates.isLive = String(isLive) === "true" || String(isLive) === "1";
    }
    if (req.file) {
      const uploaded = await uploadImageBuffer(req.file, "Shop-Swift/categories");
      await deleteCloudinaryAsset(existing.imagePublicId);
      updates.imageUrl = uploaded.url;
      updates.imagePublicId = uploaded.publicId;
    }

    const updated = await prisma.category.update({ where: { id }, data: updates });
    return sendSuccess(res, {
      message: "Category updated successfully.",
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
    if (!Number.isInteger(id)) throw new AppError("Invalid category ID.", 400);

    const existing = await prisma.category.findUnique({ where: { id } });
    if (!existing) throw new AppError("Category not found.", 404);

    await deleteCloudinaryAsset(existing.imagePublicId);
    await prisma.category.delete({ where: { id } });

    return sendSuccess(res, { message: "Category deleted successfully." });
  })
);

module.exports = router;
