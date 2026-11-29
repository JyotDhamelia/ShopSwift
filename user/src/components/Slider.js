import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiChevronLeft, FiChevronRight, FiArrowRight,
  FiTruck, FiShield, FiRefreshCw, FiAward
} from "react-icons/fi";
import "../css/slider.css";

const slides = [
  {
    id: 1,
    kicker: "NEW SEASON · 2026",
    title: "Curated Essentials",
    highlight: "for Modern Living.",
    sub: "Thoughtfully selected products across electronics, lifestyle, and fashion — delivered fast with zero compromise on quality.",
    cta: "Shop Collection",
    link: "/products",
    cardTag: "Featured Drop",
    cardMetric: "40%",
    cardMetricLabel: "Off Seasonal Picks",
    cardTitle: "Limited-Time Storewide Edit",
    cardNote: "Free express shipping on all qualifying orders.",
    highlights: [
      { icon: <FiTruck />, text: "24–48h Dispatch" },
      { icon: <FiShield />, text: "Secure Checkout" },
    ],
  },
  {
    id: 2,
    kicker: "FRESH ARRIVALS",
    title: "Built to Last.",
    highlight: "Priced for Everyone.",
    sub: "Explore weekly additions from top-rated brands. Verified quality, transparent pricing, and effortless returns.",
    cta: "Explore Catalog",
    link: "/products",
    cardTag: "Weekly Curation",
    cardMetric: "200+",
    cardMetricLabel: "New Items Added",
    cardTitle: "Handpicked By Our Team",
    cardNote: "Every item passes quality & value benchmarks.",
    highlights: [
      { icon: <FiAward />, text: "Top Rated Gear" },
      { icon: <FiRefreshCw />, text: "Easy Returns" },
    ],
  },
  {
    id: 3,
    kicker: "MEMBER EXCLUSIVE",
    title: "Smart Shopping,",
    highlight: "Zero Clutter.",
    sub: "Save favourites to your wishlist, track every order in real time, and check out in seconds.",
    cta: "Start Shopping",
    link: "/products",
    cardTag: "Best Value",
    cardMetric: "4.9",
    cardMetricLabel: "Average Store Rating",
    cardTitle: "Trusted by 50,000+ Buyers",
    cardNote: "Transparent pricing with no hidden checkout fees.",
    highlights: [
      { icon: <FiShield />, text: "Buyer Protection" },
      { icon: <FiTruck />, text: "Tracked Delivery" },
    ],
  },
];

const stats = [
  { num: "10,000+", label: "Products" },
  { num: "50,000+", label: "Customers" },
  { num: "4.9 / 5", label: "Customer Rating" },
  { num: "Free", label: "Express Shipping" },
];

export default function Slider() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  const slide = slides[current];

  const scrollToCategories = () => {
    const el = document.getElementById("categories-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else navigate("/products");
  };

  return (
    <section className="ss-hero" aria-label="Featured promotions">
      <div className="container">
        <div className="ss-hero__grid">
          {/* Left: Editorial Copy */}
          <div className="ss-hero__copy" key={slide.id}>
            <div className="ss-hero__kicker">
              <span className="ss-hero__kicker-dot" />
              {slide.kicker}
            </div>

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
          </div>

          {/* Right: Structured Showcase Card */}
          <div className="ss-hero__showcase" key={`card-${slide.id}`}>
            <div className="ss-hero__card">
              <div className="ss-hero__card-top">
                <span className="ss-hero__card-tag">{slide.cardTag}</span>
                <span className="ss-hero__card-index">
                  0{current + 1} / 0{slides.length}
                </span>
              </div>

              <div className="ss-hero__card-metric-row">
                <div className="ss-hero__card-metric">{slide.cardMetric}</div>
                <div className="ss-hero__card-metric-label">
                  {slide.cardMetricLabel}
                </div>
              </div>

              <div className="ss-hero__card-divider" />

              <h3 className="ss-hero__card-title">{slide.cardTitle}</h3>
              <p className="ss-hero__card-note">{slide.cardNote}</p>

              <div className="ss-hero__card-pills">
                {slide.highlights.map((h) => (
                  <span key={h.text} className="ss-hero__card-pill">
                    {h.icon} {h.text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Stats + Controls (zero overlap) */}
        <div className="ss-hero__footer">
          <div className="ss-hero__stats">
            {stats.map((s) => (
              <div className="ss-hero__stat" key={s.label}>
                <span className="ss-hero__stat-num">{s.num}</span>
                <span className="ss-hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="ss-hero__controls">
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
              <button
                type="button"
                className="ss-hero__nav"
                onClick={prev}
                aria-label="Previous slide"
              >
                <FiChevronLeft />
              </button>
              <button
                type="button"
                className="ss-hero__nav"
                onClick={next}
                aria-label="Next slide"
              >
                <FiChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
