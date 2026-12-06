import Menu from "./Menu";
import Footer from "./Footer";
import { useEffect, useState, useCallback } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import { isAuthenticated } from "../helpers/authStorage";
import { FiShoppingCart, FiHeart, FiPackage, FiArrowRight, FiSearch, FiStar } from "react-icons/fi";
import { toast } from "../helpers/toastHelper";
import ImageWithFallback from "./ImageWithFallback";
import CustomSelect from "./CustomSelect";
import "../css/styles.css";

export default function AllProducts() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState(() => searchParams.get("search") || "");

  useEffect(() => {
    const q = searchParams.get("search") || "";
    setSearch(q);
    setPage(1);
  }, [searchParams]);
  const [categoryId, setCategoryId] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/products", {
        params: {
          search: search.trim() || undefined,
          categoryId: categoryId || undefined,
          sort,
          page,
          limit: 12,
        },
      });
      setProducts(res.data.data || []);
      setMeta(res.data.meta || { total: 0, totalPages: 1 });
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to load products."));
    } finally {
      setLoading(false);
    }
  }, [search, categoryId, sort, page]);

  useEffect(() => {
    api.get("/categories", { params: { liveOnly: true } })
      .then((res) => setCategories(res.data.data || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadProducts();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadProducts]);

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

  return (
    <>
      <Menu />

      <div className="ss-page-hero">
        <div className="container">
          <div className="ss-page-hero__inner">
            <div className="ss-page-hero__icon"><FiPackage /></div>
            <div>
              <h1 className="ss-page-hero__title">All Products</h1>
              <p className="ss-page-hero__sub">
                {meta.total} product{meta.total !== 1 ? "s" : ""} available
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="section-pad ss-bg-body">
        <div className="container">
          {/* Search, Filter & Sort Toolbar */}
          <div className="ss-filter-bar mb-4">
            <div className="ss-filter-search">
              <FiSearch />
              <input
                type="text"
                className="ss-form-input"
                placeholder="Search products..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              />
            </div>

            <CustomSelect
              className="ss-filter-select"
              value={categoryId}
              onChange={(val) => { setCategoryId(val); setPage(1); }}
              ariaLabel="Filter by category"
              options={[
                { value: "", label: "All Categories" },
                ...categories.map((c) => ({ value: String(c.id), label: c.title })),
              ]}
            />

            <CustomSelect
              className="ss-filter-select"
              value={sort}
              onChange={(val) => { setSort(val); setPage(1); }}
              ariaLabel="Sort products"
              options={[
                { value: "newest", label: "Newest First" },
                { value: "price_asc", label: "Price: Low to High" },
                { value: "price_desc", label: "Price: High to Low" },
              ]}
            />
          </div>

          {loading ? (
            <div className="row row-cols-xl-4 row-cols-lg-3 row-cols-md-2 row-cols-1 g-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="col"><div className="skeleton" style={{ height: 320 }} /></div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="ss-empty">
              <div className="ss-empty__icon"><FiPackage /></div>
              <h3>No products found</h3>
              <p>Try clearing your search or choosing another category.</p>
              <button
                className="ss-btn ss-btn--primary"
                onClick={() => { setSearch(""); setCategoryId(""); setSort("newest"); setPage(1); }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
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
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                          <div className="ss-product-card__price">₹{product.price}</div>
                          {product.avgRating > 0 && (
                            <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--clr-orange-500)", display: "inline-flex", alignItems: "center", gap: 3 }}>
                              <FiStar /> {product.avgRating}
                            </span>
                          )}
                        </div>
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

              {meta.totalPages > 1 && (
                <div className="ss-pagination mt-5">
                  <button
                    className="ss-btn ss-btn--outline"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    Previous
                  </button>
                  <span className="ss-pagination__info">
                    Page {page} of {meta.totalPages}
                  </span>
                  <button
                    className="ss-btn ss-btn--outline"
                    disabled={page >= meta.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
