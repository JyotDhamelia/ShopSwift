import Menu from "./Menu";
import Footer from "./Footer";
import Slider from "./Slider";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { getBase, getBaseImage } from "../helpers/Common";
import {
  FiArrowRight, FiShoppingBag, FiShoppingCart, FiHeart, FiPackage
} from "react-icons/fi";
import { toast } from "../helpers/toastHelper";
import ImageWithFallback from "./ImageWithFallback";
import "../css/styles.css";

export default function Category() {
  const navigate = useNavigate();
  let [cookies] = useCookies(["user"]);
  const [data, setData] = useState([]);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);

  const AddToCartOrWishList = (productId, apiAddress) => {
    let userId = cookies["userid"];
    if (!userId) {
      toast.error("Please login to add items to cart or wishlist");
      navigate("/login");
      return;
    }
    apiAddress = getBase() + `${apiAddress}?productid=${productId}&usersid=${userId}`;
    axios.get(apiAddress)
      .then(response => {
        const d = response.data;
        if (d[0]["error"] !== "no") toast.error(d[0]["error"]);
        else toast.success(d[1]["message"]);
      })
      .catch(() => toast.error("Failed. Please try again."));
  };

  useEffect(() => {
    if (data.length === 0) {
      axios.get(getBase() + "category.php")
        .then(response => {
          if (response.status === 200) {
            const d = response.data;
            if (d[0]["error"] !== "no") toast.error(d[0]["error"]);
            else if (d[1]["total"] === 0) toast.info("No categories found");
            else { d.splice(0, 2); setData(d); }
          }
        })
        .catch(() => { setError(true); navigate("/error"); });
    }
    if (products.length === 0) {
      axios.get(getBase() + "product.php")
        .then(response => {
          if (response.status === 200) {
            const d = response.data;
            if (d[0]["error"] === "no" && d[1]["total"] > 0) {
              d.splice(0, 2);
              setProducts(d.slice(0, 8));
            }
          }
        })
        .catch(() => console.log("Failed to load products"));
    }
  }, [data, products, navigate]);

  if (error) return null;

  return (
    <>
      <Menu />
      <Slider />

      <main className="ss-bg-body">
        {/* Categories section */}
        <section id="categories-section" className="section-pad">
          <div className="container">
            <div className="ss-section-header fade-up">
              <div className="ss-section-eyebrow"><FiShoppingBag /> Our Store</div>
              <h2 className="ss-section-title">Explore Categories</h2>
              <p className="ss-section-sub">
                Find exactly what you need from our carefully curated collections
              </p>
            </div>

            <div className="row row-cols-xl-4 row-cols-lg-3 row-cols-md-2 row-cols-1 g-4">
              {data.map(cat => (
                <div key={cat.id} className="col fade-up">
                  <a href={`/product/${cat.id}`} className="ss-cat-card h-100">
                    <div className="ss-cat-card__img-wrap">
                      <ImageWithFallback
                        src={`https://theeasylearnacademy.com/shop/images/category/${cat.photo}`}
                        alt={cat.title}
                        className="ss-cat-card__img"
                      />
                      <div className="ss-cat-card__overlay">
                        <span className="ss-cat-card__explore">
                          Explore <FiArrowRight />
                        </span>
                      </div>
                    </div>
                    <div className="ss-cat-card__body">
                      <h3 className="ss-cat-card__title">{cat.title}</h3>
                      <div className="ss-cat-card__accent" />
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products section */}
        {products.length > 0 && (
          <section className="section-pad" style={{ background: "var(--bg-surface)" }}>
            <div className="container">
              <div className="ss-section-header fade-up">
                <div className="ss-section-eyebrow"><FiPackage /> Trending Now</div>
                <h2 className="ss-section-title">Featured Products</h2>
                <p className="ss-section-sub">
                  Handpicked favourites that shoppers love right now
                </p>
              </div>

              <div className="row row-cols-xl-4 row-cols-lg-3 row-cols-md-2 row-cols-1 g-4">
                {products.map(product => (
                  <div key={product.id} className="col fade-up">
                    <div className="ss-product-card h-100">
                      <span className="ss-product-card__badge">New</span>

                      <div className="ss-product-card__img-wrap">
                        <a href={"/product-detail/" + product.id}>
                          <ImageWithFallback
                            src={getBaseImage() + "product/" + product.photo}
                            alt={product.title}
                            className="ss-product-card__img"
                          />
                        </a>
                        <div className="ss-product-card__overlay">
                          <a href={"/product-detail/" + product.id} className="ss-product-card__quick">
                            Quick View <FiArrowRight />
                          </a>
                        </div>
                      </div>

                      <div className="ss-product-card__body">
                        <h5 className="ss-product-card__title">
                          <a href={"/product-detail/" + product.id}>{product.title}</a>
                        </h5>
                        <div className="ss-product-card__price">₹{product.price}</div>
                        <div className="ss-product-card__actions">
                          <button
                            className="ss-btn-cart"
                            onClick={() => AddToCartOrWishList(product.id, "add_to_cart.php")}
                          >
                            <FiShoppingCart /><span>Add to Cart</span>
                          </button>
                          <button
                            className="ss-btn-wish"
                            onClick={() => AddToCartOrWishList(product.id, "add_to_wishlist.php")}
                            title="Wishlist"
                          >
                            <FiHeart />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-5">
                <a href="/products" className="ss-btn ss-btn--outline">
                  View All Products <FiArrowRight />
                </a>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
