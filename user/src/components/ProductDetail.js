import Menu from "./Menu";
import Footer from "./Footer";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { getBase, getBaseImage } from "../helpers/Common";
import {
  FiHeart, FiShoppingCart, FiTag, FiArrowLeft, FiStar
} from "react-icons/fi";
import { toast } from "../helpers/toastHelper";
import ImageWithFallback from "./ImageWithFallback";
import "../css/styles.css";

export default function ProductDetail() {
  var [product, setProduct] = useState("");
  let [cookies] = useCookies(["user"]);
  let navigate = useNavigate();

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
    if (product === "") {
      let productid = window.location.href.split("/").pop();
      let apiAddress = getBase() + "product.php?productid=" + productid;
      axios({ method: "get", responseType: "json", url: apiAddress })
        .then(response => {
          if (response.status === 200) {
            let data = response.data;
            if (data[0]["error"] !== "no") toast.error(data[0]["error"]);
            else if (data[1]["total"] === 0) toast.error("No product found");
            else { data.splice(0, 2); setProduct(data[0]); }
          }
        })
        .catch(() => { toast.error("Failed to load product details"); navigate("/error"); });
    }
  }, [product, navigate]);

  return (
    <>
      <Menu />

      {/* Breadcrumb */}
      <div style={{
        background: "var(--bg-surface)",
        borderBottom: "1px solid var(--border-color)",
        padding: "12px 0"
      }}>
        <div className="container">
          <button
            onClick={() => navigate(-1)}
            style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              background: "none", border: "none", cursor: "pointer",
              color: "var(--text-secondary)", fontSize: "0.875rem", fontWeight: 600,
              padding: 0
            }}
          >
            <FiArrowLeft /> Back
          </button>
        </div>
      </div>

      <main className="ss-bg-body">
        <div className="container section-pad">
          <div className="row g-5 align-items-start">
            {/* Image */}
            <div className="col-lg-6">
              <div className="ss-detail-img-wrap">
                <ImageWithFallback
                  src={getBaseImage() + "product/" + product.photo}
                  alt={product.title}
                />
              </div>
            </div>

            {/* Info */}
            <div className="col-lg-6">
              <div className="ss-detail-info">
                <div className="ss-detail-badge">
                  <FiStar /> New Arrival
                </div>

                <h1 className="ss-detail-title">{product.title}</h1>

                <div className="ss-detail-price">
                  <FiTag style={{ marginRight: "6px", fontSize: "0.75em" }} />
                  ₹{product.price}
                </div>

                <p className="ss-detail-desc-label">Description</p>
                <p className="ss-detail-desc">
                  {product.detail || "No description available for this product."}
                </p>

                <div className="ss-detail-actions">
                  <button
                    className="ss-btn-detail-cart"
                    onClick={() => AddToCartOrWishList(product.id, "add_to_cart.php")}
                  >
                    <FiShoppingCart /> Add to Cart
                  </button>
                  <button
                    className="ss-btn-detail-wish"
                    onClick={() => AddToCartOrWishList(product.id, "add_to_wishlist.php")}
                  >
                    <FiHeart /> Wishlist
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
