import Menu from "./Menu";
import Footer from "./Footer";
import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import { isAuthenticated } from "../helpers/authStorage";
import { FiHeart, FiShoppingCart, FiTag, FiArrowLeft, FiStar } from "react-icons/fi";
import { toast } from "../helpers/toastHelper";
import ImageWithFallback from "./ImageWithFallback";
import CustomSelect from "./CustomSelect";
import "../css/styles.css";

export default function ProductDetail() {
  const [product, setProduct] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const { productid } = useParams();
  const navigate = useNavigate();

  const loadProduct = useCallback(async () => {
    try {
      const res = await api.get(`/products/${productid}`);
      setProduct(res.data.data);
    } catch (err) {
      toast.error(getErrorMessage(err, "Product not found."));
    }
  }, [productid]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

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

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated()) {
      toast.error("Please login to leave a review.");
      navigate("/login");
      return;
    }
    setSubmittingReview(true);
    try {
      const res = await api.post(`/products/${productid}/reviews`, { rating, comment });
      toast.success(res.data.message || "Review submitted!");
      setComment("");
      loadProduct();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSubmittingReview(false);
    }
  };

  if (!product) {
    return (
      <>
        <Menu />
        <div className="container py-5 text-center">
          <div className="skeleton" style={{ height: 400, maxWidth: 900, margin: "0 auto" }} />
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Menu />

      <main className="ss-detail-wrap ss-bg-body">
        <div className="container">
          <div className="mb-4">
            <Link to="/products" className="ss-btn ss-btn--outline" style={{ padding: "8px 18px", fontSize: "0.85rem" }}>
              <FiArrowLeft /> Back to Products
            </Link>
          </div>

          <div className="row g-5 align-items-start">
            <div className="col-lg-6">
              <div className="ss-detail-img-wrap">
                <ImageWithFallback
                  src={product.imageUrl}
                  alt={product.title}
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="ss-detail-cat">
                <FiTag size={12} /> {product.category?.title || "Product"}
              </div>

              <h1 className="ss-detail-title">{product.title}</h1>

              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <div style={{ display: "flex", gap: "3px", color: "var(--clr-orange-500)" }}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <FiStar
                      key={n}
                      size={16}
                      fill={n <= Math.round(product.avgRating || 0) ? "currentColor" : "none"}
                    />
                  ))}
                </div>
                <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                  {product.avgRating ? `${product.avgRating} / 5` : "No ratings yet"} ({product.reviewCount || 0} reviews)
                </span>
              </div>

              <div className="ss-detail-price">₹{product.price}</div>

              <div className="ss-detail-desc">
                <p>{product.description}</p>
              </div>

              <div className="ss-detail-meta">
                <div className="ss-detail-meta-item">
                  <strong>Availability</strong>
                  <span style={{ color: product.stock > 0 ? "#16a34a" : "#dc2626" }}>
                    {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                  </span>
                </div>
                <div className="ss-detail-meta-item">
                  <strong>Category</strong>
                  <span>{product.category?.title || "General"}</span>
                </div>
              </div>

              <div className="ss-detail-actions">
                <button
                  className="ss-btn-cart"
                  style={{ height: "52px", fontSize: "1rem", borderRadius: "var(--radius-md)" }}
                  disabled={product.stock <= 0}
                  onClick={() => AddToCartOrWishList(product.id, "cart")}
                >
                  <FiShoppingCart size={18} />
                  <span>{product.stock > 0 ? "Add to Cart" : "Out of Stock"}</span>
                </button>
                <button
                  className="ss-btn-wish"
                  style={{ width: "52px", height: "52px", borderRadius: "var(--radius-md)" }}
                  onClick={() => AddToCartOrWishList(product.id, "wishlist")}
                  title="Add to Wishlist"
                >
                  <FiHeart size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <section className="ss-reviews-section mt-5 pt-4">
            <h2 className="ss-reviews-title">Customer Reviews</h2>
            <div className="row g-4 mt-2">
              <div className="col-lg-5">
                <form className="ss-review-form" onSubmit={handleReviewSubmit}>
                  <h4 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: 14 }}>Write a Review</h4>
                  <div className="ss-form-group">
                    <label className="ss-form-label">Rating</label>
                    <CustomSelect
                      value={rating}
                      onChange={(val) => setRating(Number(val))}
                      ariaLabel="Rating"
                      options={[
                        { value: 5, label: "5 Stars — Excellent" },
                        { value: 4, label: "4 Stars — Very Good" },
                        { value: 3, label: "3 Stars — Average" },
                        { value: 2, label: "2 Stars — Fair" },
                        { value: 1, label: "1 Star — Poor" },
                      ]}
                    />
                  </div>
                  <div className="ss-form-group">
                    <label className="ss-form-label" htmlFor="rev-comment">Comment</label>
                    <textarea
                      id="rev-comment"
                      className="ss-form-input"
                      rows={3}
                      placeholder="Share your experience with this product..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="ss-btn ss-btn--primary" disabled={submittingReview}>
                    {submittingReview ? "Submitting..." : "Submit Review"}
                  </button>
                </form>
              </div>

              <div className="col-lg-7">
                {(!product.reviews || product.reviews.length === 0) ? (
                  <p style={{ color: "var(--text-secondary)" }}>
                    No reviews yet. Be the first to review this product.
                  </p>
                ) : (
                  <div className="ss-review-list">
                    {product.reviews.map((r) => (
                      <div key={r.id} className="ss-review-item">
                        <div className="ss-review-item__head">
                          <strong>{r.user?.name || "Customer"}</strong>
                          <span style={{ color: "var(--clr-orange-500)", fontWeight: 700, fontSize: "0.85rem" }}>
                            {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
                          </span>
                        </div>
                        {r.comment && <p className="ss-review-item__body">{r.comment}</p>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
