import Menu from "./Menu";
import Footer from "./Footer";
import axios from "axios";
import { useEffect, useState } from "react";
import { getBase, getBaseImage } from "../helpers/Common";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import { FiShoppingCart, FiHeart, FiPackage, FiArrowRight } from "react-icons/fi";
import { toast } from "../helpers/toastHelper";
import ImageWithFallback from "./ImageWithFallback";
import "../css/styles.css";

export default function Product() {
  let [cookies] = useCookies(["user"]);
  let navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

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
        const data = response.data;
        if (data[0]["error"] !== "no") toast.error(data[0]["error"]);
        else toast.success(data[1]["message"]);
      })
      .catch(() => toast.error("Failed. Please try again."));
  };

  useEffect(() => {
    if (products.length === 0) {
      const categoryId = window.location.href.split("/").pop();
      axios.get(getBase() + "product.php?categoryid=" + categoryId)
        .then(response => {
          if (response.status !== 200) {
            toast.error("Something went wrong. Please try again later.");
          } else {
            const data = response.data;
            if (data[0]["error"] !== "no") setMessage(data[0]["error"]);
            else if (data[1]["total"] === 0) setMessage("No products found in this category");
            else { data.splice(0, 2); setProducts(data); }
          }
        })
        .catch(() => { toast.error("Failed to load products"); navigate("/error"); });
    }
  }, [navigate, products]);

  return (
    <>
      <Menu />

      {/* Page hero */}
      <div className="ss-page-hero">
        <div className="container">
          <div className="ss-page-hero__inner">
            <div className="ss-page-hero__icon"><FiPackage /></div>
            <div>
              <h1 className="ss-page-hero__title">Our Products</h1>
              <p className="ss-page-hero__sub">Browse through our amazing collection</p>
            </div>
          </div>
        </div>
      </div>

      <main className="ss-bg-body section-pad">
        <div className="container">
          {message ? (
            <div className="ss-empty">
              <div className="ss-empty__icon"><FiPackage /></div>
              <h3>{message}</h3>
              <p>Try a different category or check back later.</p>
              <a href="/" className="ss-btn ss-btn--primary" style={{ marginTop: "8px" }}>
                Browse Categories
              </a>
            </div>
          ) : (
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
