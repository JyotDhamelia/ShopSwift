import Menu from "./Menu";
import Footer from "./Footer";
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import { isAuthenticated } from "../helpers/authStorage";
import { FiShoppingCart, FiHeart, FiPackage, FiArrowRight, FiArrowLeft } from "react-icons/fi";
import { toast } from "../helpers/toastHelper";
import ImageWithFallback from "./ImageWithFallback";
import "../css/styles.css";

export default function Product() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categoryTitle, setCategoryTitle] = useState("Category Products");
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
    setLoading(true);
    Promise.all([
      api.get(`/categories/${categoryId}`).catch(() => null),
      api.get("/products", { params: { categoryId, limit: 48 } }),
    ])
      .then(([catRes, prodRes]) => {
        if (!active) return;
        if (catRes?.data?.data?.title) setCategoryTitle(catRes.data.data.title);
        setProducts(prodRes.data.data || []);
      })
      .catch((err) => toast.error(getErrorMessage(err, "Failed to load products.")))
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false; };
  }, [categoryId]);

  return (
    <>
      <Menu />

      <div className="ss-page-hero">
        <div className="container">
          <div className="ss-page-hero__inner">
            <div className="ss-page-hero__icon"><FiPackage /></div>
            <div>
              <h1 className="ss-page-hero__title">{categoryTitle}</h1>
              <p className="ss-page-hero__sub">
                {products.length} product{products.length !== 1 ? "s" : ""} found
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="section-pad ss-bg-body">
        <div className="container">
          {loading ? (
            <div className="row row-cols-xl-4 row-cols-lg-3 row-cols-md-2 row-cols-1 g-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="col"><div className="skeleton" style={{ height: 320 }} /></div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="ss-empty">
              <div className="ss-empty__icon"><FiPackage /></div>
              <h3>No products in this category</h3>
              <p>Try exploring other categories or view all products.</p>
              <Link to="/" className="ss-btn ss-btn--primary"><FiArrowLeft /> Back Home</Link>
            </div>
          ) : (
            <div className="row row-cols-xl-4 row-cols-lg-3 row-cols-md-2 row-cols-1 g-4">
              {products.map((product) => (
                <div key={product.id} className="col fade-up">
                  <div className="ss-product-card h-100">
                    <span className="ss-product-card__badge">
                      {product.stock > 0 ? "In Stock" : "Out of Stock"}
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
                      <div className="ss-product-card__price">₹{product.price}</div>
                      <div className="ss-product-card__actions">
                        <button
                          className="ss-btn-cart"
                          disabled={product.stock <= 0}
                          onClick={() => AddToCartOrWishList(product.id, "cart")}
                        >
                          <FiShoppingCart /><span>{product.stock > 0 ? "Add to Cart" : "Sold Out"}</span>
                        </button>
                        <button
                          className="ss-btn-wish"
                          onClick={() => AddToCartOrWishList(product.id, "wishlist")}
                          title="Add to Wishlist"
                        >
                          <FiHeart />
                        </button>
                      </div>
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
