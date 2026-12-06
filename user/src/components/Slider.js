import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiChevronLeft, FiChevronRight, FiArrowRight,
  FiTruck, FiShield, FiRefreshCw, FiAward
} from "react-icons/fi";
import "../css/slider.css";

const slides = [
  {
    id: 1,
    kicker: "New Season · 2026",
    title: "Curated Gear for",
    highlight: "Everyday Living.",
    sub: "Minimalist electronics, apparel, and home essentials built to last — shipped fast with zero compromise.",
    cta: "Shop Collection",
    link: "/products",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80",
    badge: "Featured Drop",
    productName: "Wireless Studio Headphones",
    price: "₹4,999",
    productLink: "/products",
  },
  {
    id: 2,
    kicker: "Crafted Essentials",
    title: "Designed Clean.",
    highlight: "Priced Honestly.",
    sub: "Explore weekly additions across watches, sneakers, and workspace tools — all quality-verified.",
    cta: "Explore Catalog",
    link: "/products",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=80",
    badge: "Bestseller",
    productName: "Minimalist Chrono Watch",
    price: "₹5,999",
    productLink: "/products",
  },
  {
    id: 3,
    kicker: "Smart Workspace",
    title: "Elevate Your",
    highlight: "Daily Setup.",
    sub: "Upgrade your desk, carry, and comfort with thoughtfully engineered everyday pieces.",
    cta: "Browse Now",
    link: "/products",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=80",
    badge: "Trending",
    productName: "Everyday Urban Sneakers",
    price: "₹2,799",
    productLink: "/products",
  },
];

const perks = [
  { icon: <FiTruck />, title: "Express Dispatch", sub: "24–48h order fulfillment" },
  { icon: <FiShield />, title: "Buyer Protection", sub: "100% secure checkout" },
  { icon: <FiRefreshCw />, title: "Easy Returns", sub: "Hassle-free 7-day returns" },
  { icon: <FiAward />, title: "4.9 / 5 Rated", sub: "Loved by 50,000+ buyers" },
];

export default function Slider({ featuredProducts = [] }) {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  const baseSlide = slides[current];
  const liveProduct = featuredProducts[current];
  const slide = liveProduct
    ? {
        ...baseSlide,
        image: liveProduct.imageUrl || baseSlide.image,
        productName: liveProduct.title,
        price: `₹${liveProduct.price}`,
        productLink: `/product-detail/${liveProduct.id}`,
      }
    : baseSlide;

  const scrollToCategories = () => {
    const el = document.getElementById("categories-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else navigate("/products");
  };

  return (
    <section className="ss-hero" aria-label="Featured promotions">
      <div className="container">
        <div className="ss-hero__frame">
          <div className="ss-hero__grid">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${slide.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="ss-hero__kicker">{slide.kicker}</div>
                <h1 className="ss-hero__title">
                  {slide.title}
                  <br />
                  <span>{slide.highlight}</span>
                </h1>
                <p className="ss-hero__sub">{slide.sub}</p>

                <div className="ss-hero__actions">
                  <button
                    type="button"
                    className="ss-hero__cta ss-hero__cta--primary"
                    onClick={() => navigate(slide.link)}
                  >
                    {slide.cta} <FiArrowRight />
                  </button>
                  <button
                    type="button"
                    className="ss-hero__cta ss-hero__cta--secondary"
                    onClick={scrollToCategories}
                  >
                    Browse Categories
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`media-${slide.id}`}
                className="ss-hero__media"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
              >
                <div className="ss-hero__visual-card">
                  <img
                    src={slide.image}
                    alt={slide.productName}
                    className="ss-hero__visual-img"
                  />
                  <Link to={slide.productLink} className="ss-hero__visual-float">
                    <div>
                      <div className="ss-hero__visual-tag">{slide.badge}</div>
                      <div className="ss-hero__visual-name">{slide.productName}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span className="ss-hero__visual-price">{slide.price}</span>
                      <FiArrowRight />
                    </div>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="ss-hero__footer">
            <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--text-muted)", fontVariantNumeric: "tabular-nums" }}>
              0{current + 1} / 0{slides.length}
            </div>

            <div className="ss-hero__dots" role="tablist" aria-label="Slide pagination">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === current}
                  className={`ss-hero__dot${i === current ? " active" : ""}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="ss-hero__arrows">
              <button type="button" className="ss-hero__nav" onClick={prev} aria-label="Previous slide">
                <FiChevronLeft />
              </button>
              <button type="button" className="ss-hero__nav" onClick={next} aria-label="Next slide">
                <FiChevronRight />
              </button>
            </div>
          </div>
        </div>

        {/* Value Props Strip */}
        <div className="ss-perks">
          {perks.map((p) => (
            <div key={p.title} className="ss-perk">
              <div className="ss-perk__icon">{p.icon}</div>
              <div>
                <div className="ss-perk__title">{p.title}</div>
                <div className="ss-perk__sub">{p.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
