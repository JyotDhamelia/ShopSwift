import Menu from "./Menu";
import Footer from "./Footer";
import { useEffect, useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import { isAuthenticated } from "../helpers/authStorage";
import { toast } from "../helpers/toastHelper";
import { FiTrash, FiShoppingCart, FiHeart, FiArrowRight } from "react-icons/fi";
import ImageWithFallback from "./ImageWithFallback";
import "../css/styles.css";

export default function Wishlist() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadWishlist = useCallback(async () => {
    try {
      const res = await api.get("/wishlist");
      setData(res.data.data || []);
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to load wishlist."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }
    loadWishlist();
  }, [navigate, loadWishlist]);

  const DeleteFromWishlist = async (wishlistId) => {
    try {
      await api.delete(`/wishlist/${wishlistId}`);
      setData((prev) => prev.filter((item) => item.id !== wishlistId));
      toast.success("Removed from wishlist");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const MoveToCart = async (wishlistId) => {
    try {
      const res = await api.post(`/wishlist/${wishlistId}/move-to-cart`);
      setData((prev) => prev.filter((item) => item.id !== wishlistId));
      toast.success(res.data.message || "Moved to cart!");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <>
      <Menu />

      <div className="ss-page-hero">
        <div className="container">
          <div className="ss-page-hero__inner">
            <div className="ss-page-hero__icon"><FiHeart /></div>
            <div>
              <h1 className="ss-page-hero__title">My Wishlist</h1>
              <p className="ss-page-hero__sub">
                {data.length} saved item{data.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="section-pad ss-bg-body">
        <div className="container">
          {loading ? (
            <div className="skeleton" style={{ height: 260 }} />
          ) : data.length === 0 ? (
            <div className="ss-empty">
              <div className="ss-empty__icon"><FiHeart /></div>
              <h3>Your wishlist is empty</h3>
              <p>Save items you love here so you never lose track of them.</p>
              <Link to="/products" className="ss-btn ss-btn--primary">
                Explore Products <FiArrowRight />
              </Link>
            </div>
          ) : (
            <div className="row row-cols-xl-4 row-cols-lg-3 row-cols-md-2 row-cols-1 g-4">
              {data.map((item) => (
                <div key={item.id} className="col fade-up">
                  <div className="ss-product-card h-100">
                    <button
                      onClick={() => DeleteFromWishlist(item.id)}
                      className="ss-btn-del"
                      style={{ position: "absolute", top: 10, right: 10, zIndex: 6, padding: "5px 10px" }}
                      title="Remove from wishlist"
                    >
                      <FiTrash size={13} />
                    </button>

                    <div className="ss-product-card__img-wrap">
                      <Link to={`/product-detail/${item.product.id}`}>
                        <ImageWithFallback
                          src={item.product.imageUrl}
                          alt={item.product.title}
                          className="ss-product-card__img"
                        />
                      </Link>
                    </div>

                    <div className="ss-product-card__body">
                      <h5 className="ss-product-card__title">
                        <Link to={`/product-detail/${item.product.id}`}>{item.product.title}</Link>
                      </h5>
                      <div className="ss-product-card__price">₹{item.product.price}</div>
                      <button
                        className="ss-btn-cart w-100"
                        disabled={item.product.stock <= 0}
                        onClick={() => MoveToCart(item.id)}
                      >
                        <FiShoppingCart />
                        <span>{item.product.stock > 0 ? "Move to Cart" : "Out of Stock"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
