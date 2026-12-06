const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const adminPasswordHash = await bcrypt.hash("Admin@123", 10);
  const customerPasswordHash = await bcrypt.hash("Customer@123", 10);

  await prisma.user.upsert({
    where: { email: "admin@shopswift.com" },
    update: {},
    create: {
      name: "ShopSwift Admin",
      email: "admin@shopswift.com",
      mobile: "9876543210",
      passwordHash: adminPasswordHash,
      role: "admin",
    },
  });

  await prisma.user.upsert({
    where: { email: "customer@shopswift.com" },
    update: {},
    create: {
      name: "Demo Customer",
      email: "customer@shopswift.com",
      mobile: "9123456789",
      passwordHash: customerPasswordHash,
      role: "customer",
    },
  });

  const starterCategories = [
    {
      title: "Electronics",
      slug: "electronics",
      imageUrl: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=80",
      isLive: true,
    },
    {
      title: "Fashion",
      slug: "fashion",
      imageUrl: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80",
      isLive: true,
    },
    {
      title: "Home & Living",
      slug: "home-living",
      imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
      isLive: true,
    },
    {
      title: "Accessories",
      slug: "accessories",
      imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
      isLive: true,
    },
  ];

  const categories = {};
  for (const cat of starterCategories) {
    const saved = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    categories[cat.slug] = saved;
  }

  const starterProducts = [
    {
      categoryId: categories["electronics"].id,
      title: "Wireless Studio Headphones",
      slug: "wireless-studio-headphones",
      price: 4999,
      stock: 25,
      description: "Active noise-canceling over-ear headphones with 40-hour battery life and spatial audio support.",
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    },
    {
      categoryId: categories["electronics"].id,
      title: "Mechanical Tactile Keyboard",
      slug: "mechanical-tactile-keyboard",
      price: 3499,
      stock: 18,
      description: "Compact 75% wireless mechanical keyboard with hot-swappable switches and aluminum frame.",
      imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",
    },
    {
      categoryId: categories["accessories"].id,
      title: "Minimalist Chrono Watch",
      slug: "minimalist-chrono-watch",
      price: 5999,
      stock: 15,
      description: "Sapphire crystal dial with stainless steel mesh strap and 5ATM water resistance.",
      imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    },
    {
      categoryId: categories["fashion"].id,
      title: "Everyday Urban Sneakers",
      slug: "everyday-urban-sneakers",
      price: 2799,
      stock: 40,
      description: "Lightweight breathable knit sneakers engineered for all-day comfort.",
      imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    },
    {
      categoryId: categories["home-living"].id,
      title: "Warm Ambient Desk Lamp",
      slug: "warm-ambient-desk-lamp",
      price: 1899,
      stock: 30,
      description: "Stepless dimming LED desk lamp with matte anodized finish and USB-C charging.",
      imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
    },
    {
      categoryId: categories["accessories"].id,
      title: "Matte Leather Everyday Backpack",
      slug: "matte-leather-everyday-backpack",
      price: 3299,
      stock: 20,
      description: "Water-resistant 16-inch laptop backpack with padded compartments and luggage pass-through.",
      imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    },
  ];

  for (const prod of starterProducts) {
    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: {},
      create: prod,
    });
  }

  console.log("Seed completed: admin@shopswift.com / Admin@123");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
