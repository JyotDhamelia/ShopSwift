import Menu from "./Menu";
import Footer from "./Footer";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { getBase, getBaseImage } from "../helpers/Common";
import { useNavigate } from "react-router-dom";
import { toast } from "../helpers/toastHelper";
import { FiTrash, FiShoppingCart, FiHeart, FiArrowRight } from "react-icons/fi";
import ImageWithFallback from "./ImageWithFallback";
import "../css/styles.css";

export default function Wishlist() {
  var [data, setData] = useState([]);
  var [cookies] = useCookies(["user"]);
  let navigate = useNavigate();

  let DeleteFromWishlist = wishlistid => {
    let apiAddress = getBase() + "delete_from_wishlist.php?wishlistid=" + wishlistid;
    axios({ method: "get", responseType: "json", url: apiAddress })
      .then(response => {
        if (response.status === 200) {
          let temp = response.data;
          if (temp[0]["error"] !== "no") toast.error(temp[0]["error"]);
          else {
            toast.success("Item removed from wishlist");
            setData(d => d.filter(item => item.id !== wishlistid));
          }
        }
      });
    return false;
  };

  let MoveToCart = (productid, wishlistid) => {
    let userid = cookies["userid"];
    let apiAddress = getBase() + `move_to_cart.php?usersid=${userid}&productid=${productid}`;
    axios({ method: "get", responseType: "json", url: apiAddress })
      .then(response => {
        if (response.status === 200) {
          let temp = response.data;
          if (temp[0]["error"] !== "no") toast.error(temp[0]["error"]);
          else {
            toast.success("Item moved to cart");
            DeleteFromWishlist(wishlistid);
          }
        }
      });
  };

  useEffect(() => {
    if (data.length === 0) {
      var apiAddress = getBase() + "wishlist.php?usersid=" + cookies["userid"];
      axios({ method: "get", responseType: "json", url: apiAddress })
        .then(response => {
          if (response.status === 200) {
            let temp = response.data;
            if (temp[0]["error"] !== "no") toast.error(temp[0]["error"]);
            else if (temp[1]["total"] === 0) toast.info("Your wishlist is empty");
            else { temp.splice(0, 2); setData(temp); }
          }
        })
        .catch(() => navigate("/error"));
    }
  }, [data, cookies, navigate]);

  return (
    <>
      <Menu />

      {/* Page hero */}
      <div className="ss-page-hero">
        <div className="container">
          <div className="ss-page-hero__inner">
            <div className="ss-page-hero__icon"><FiHeart /></div>
            <div>
              <h1 className="ss-page-hero__title">My Wishlist</h1>
              <p className="ss-page-hero__sub">Your favourite products saved for later</p>
            </div>
          </div>
        </div>
      </div>

      <main className="ss-bg-body section-pad">
        <div className="container">
          {data.length === 0 ? (
            <div className="ss-empty">
              <div className="ss-empty__icon"><FiHeart /></div>
              <h3>Your wishlist is empty</h3>
              <p>Save items you love to revisit them later!</p>
              <a href="/" className="ss-btn ss-btn--primary" style={{ marginTop: "8px" }}>
                Continue Shopping
              </a>
            </div>
          ) : (
            <div className="row row-cols-xl-4 row-cols-lg-3 row-cols-md-2 row-cols-1 g-4">
              {data.map(item => (
                <div key={item.id} className="col fade-up">
                  <div className="ss-product-card h-100">
                    <span className="ss-product-card__badge">Saved</span>

                    {/* Delete button */}
                    <button
                      className="ss-wish-del"
                      onClick={() => DeleteFromWishlist(item.id)}
                      title="Remove from wishlist"
                    >
                      <FiTrash />
                    </button>

                    <div className="ss-product-card__img-wrap">
                      <a href={`/product-detail/${item.productid}`}>
                        <ImageWithFallback
                          src={getBaseImage() + "product/" + item.photo}
                          alt={item.title}
                          className="ss-product-card__img"
                        />
                      </a>
                      <div className="ss-product-card__overlay">
                        <a href={`/product-detail/${item.productid}`} className="ss-product-card__quick">
                          Quick View <FiArrowRight />
                        </a>
                      </div>
                    </div>

                    <div className="ss-product-card__body">
                      <h5 className="ss-product-card__title">
                        <a href={`/product-detail/${item.productid}`}>{item.title}</a>
                      </h5>
                      <div className="ss-product-card__price">₹{item.price}</div>
                      <button
                        className="ss-btn-cart"
                        style={{ width: "100%" }}
                        onClick={() => MoveToCart(item.productid, item.id)}
                      >
                        <FiShoppingCart /><span>Move to Cart</span>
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
