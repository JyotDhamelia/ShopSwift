import Menu from "./Menu";
import Footer from "./Footer";
import Slider from "./Slider";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import api, { getErrorMessage } from "../services/api";
import { isAuthenticated } from "../helpers/authStorage";
import {
  FiArrowRight, FiShoppingBag, FiShoppingCart, FiHeart, FiPackage, FiStar
} from "react-icons/fi";
import { toast } from "../helpers/toastHelper";
import ImageWithFallback from "./ImageWithFallback";
import "../css/styles.css";

export default function Category() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const AddToCartOrWishList = async (productId, type) => {
    if (!isAuthenticated()) {
      toast.error("Please login to add items to cart or wishlist");
      navigate("/login");
      return;
    }
    try {
      const endpoint = type === "cart" ? "/cart" : "/wishlist";
      const res = await api.post(endpoint, { productId, quantity: 1 });
      toast.success(res.data.message || "Updated!");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  useEffect(() => {
    let active = true;
    async function loadStorefront() {
      try {
        const [catRes, prodRes] = await Promise.all([
          api.get("/categories", { params: { liveOnly: true } }),
          api.get("/products", { params: { limit: 8, sort: "newest" } }),
        ]);
        if (!active) return;
        setData(catRes.data.data || []);
        setProducts(prodRes.data.data || []);
      } catch (err) {
        toast.error(getErrorMessage(err, "Unable to load store catalog."));
      } finally {
        if (active) setLoading(false);
      }
    }
    loadStorefront();
    return () => { active = false; };
  }, []);

  return (
    <>
      <Menu />
      <Slider featuredProducts={products.slice(0, 3)} />

      <main className="ss-bg-body">
        <section id="categories-section" className="section-pad">
          <div className="container">
            <div className="ss-section-header">
              <div>
                <div className="ss-section-eyebrow"><FiShoppingBag /> Collections</div>
                <h2 className="ss-section-title">Shop by Category</h2>
                <p className="ss-section-sub">
                  Curated departments designed around everyday essentials
                </p>
              </div>
              <Link to="/products" className="ss-btn ss-btn--outline">
                All Products <FiArrowRight />
              </Link>
            </div>

            {loading ? (
              <div className="row row-cols-xl-3 row-cols-lg-3 row-cols-md-2 row-cols-1 g-4">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="col">
                    <div className="skeleton" style={{ height: 240 }} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="row row-cols-xl-3 row-cols-lg-3 row-cols-md-2 row-cols-1 g-4">
                {data.map((cat, idx) => (
                  <motion.div
                    key={cat.id}
                    className="col"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                  >
                    <Link to={`/product/${cat.id}`} className="ss-cat-card">
                      <div className="ss-cat-card__img-wrap">
                        <ImageWithFallback
                          src={cat.imageUrl}
                          alt={cat.title}
                          className="ss-cat-card__img"
                        />
                        <div className="ss-cat-card__overlay">
                          <div>
                            <h3 className="ss-cat-card__title">{cat.title}</h3>
                            <span className="ss-cat-card__count">
                              {cat._count?.products ?? 0} items
                            </span>
                          </div>
                          <span className="ss-cat-card__arrow">
                            <FiArrowRight />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {products.length > 0 && (
          <section className="section-pad" style={{ background: "var(--bg-surface)", borderTop: "1px solid var(--border-color)" }}>
            <div className="container">
              <div className="ss-section-header">
                <div>
                  <div className="ss-section-eyebrow"><FiPackage /> Trending Now</div>
                  <h2 className="ss-section-title">Featured Arrivals</h2>
                  <p className="ss-section-sub">
                    Handpicked favourites that shoppers love right now
                  </p>
                </div>
                <Link to="/products" className="ss-btn ss-btn--outline">
                  View All <FiArrowRight />
                </Link>
              </div>

              <div className="row row-cols-xl-4 row-cols-lg-3 row-cols-md-2 row-cols-1 g-4">
                {products.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    className="col"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.28, delay: (idx % 4) * 0.05 }}
                  >
                    <div className="ss-product-card h-100">
                      <span className="ss-product-card__badge">
                        {product.stock > 0 ? "In Stock" : "Sold Out"}
                      </span>

                      <div className="ss-product-card__img-wrap">
                        <Link to={`/product-detail/${product.id}`}>
                          <ImageWithFallback
                            src={product.imageUrl}
                            alt={product.title}
                            className="ss-product-card__img"
                          />
                        </Link>
                        <div className="ss-product-card__overlay">
                          <Link to={`/product-detail/${product.id}`} className="ss-product-card__quick">
                            Quick View <FiArrowRight />
                          </Link>
                        </div>
                      </div>

                      <div className="ss-product-card__body">
                        <h5 className="ss-product-card__title">
                          <Link to={`/product-detail/${product.id}`}>{product.title}</Link>
                        </h5>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                          <div className="ss-product-card__price">₹{product.price}</div>
                          {product.avgRating > 0 && (
                            <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--clr-orange-500)", display: "inline-flex", alignItems: "center", gap: 3 }}>
                              <FiStar /> {product.avgRating}
                            </span>
                          )}
                        </div>
                        <div className="ss-product-card__actions">
                          <motion.button
                            whileTap={{ scale: 0.97 }}
                            className="ss-btn-cart"
                            disabled={product.stock <= 0}
                            onClick={() => AddToCartOrWishList(product.id, "cart")}
                          >
                            <FiShoppingCart /><span>{product.stock > 0 ? "Add to Cart" : "Sold Out"}</span>
                          </motion.button>
                          <motion.button
                            whileTap={{ scale: 0.92 }}
                            className="ss-btn-wish"
                            onClick={() => AddToCartOrWishList(product.id, "wishlist")}
                            title="Wishlist"
                          >
                            <FiHeart />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
