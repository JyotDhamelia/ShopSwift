import Menu from "./Menu";
import Footer from "./Footer";
import Checkout from "./Checkout";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { getBase, getBaseImage } from "../helpers/Common";
import { useNavigate } from "react-router-dom";
import { toast } from "../helpers/toastHelper";
import { FiTrash, FiCreditCard, FiShoppingCart } from "react-icons/fi";
import ImageWithFallback from "./ImageWithFallback";
import "../css/styles.css";

export default function Cart() {
  var [data, setData] = useState([]);
  var [total, setTotal] = useState(0);
  var [cookies] = useCookies(["user"]);
  var [showCheckout, setShowCheckout] = useState(false);
  let navigate = useNavigate();

  let DeleteFromCart = (cartid, price, quantity) => {
    let apiAddress = getBase() + "delete_from_cart.php?cartid=" + cartid;
    axios({ method: "get", responseType: "json", url: apiAddress })
      .then(response => {
        if (response.status === 200) {
          let temp = response.data;
          if (temp[0]["error"] !== "no") toast.error(temp[0]["error"]);
          else {
            toast.success("Item removed from cart");
            setData(d => d.filter(item => item.cartid !== cartid));
            setTotal(t => t - price * quantity);
          }
        }
      });
    return false;
  };

  const handleCheckoutSuccess = async () => {
    setShowCheckout(false);
    const deletePromises = data.map(item => {
      return axios({ method: "get", responseType: "json", url: getBase() + "delete_from_cart.php?cartid=" + item.cartid })
        .catch(err => console.error("Failed to delete cart item:", err));
    });
    await Promise.all(deletePromises);
    setData([]);
    setTotal(0);
    toast.success("Order placed successfully!");
  };

  useEffect(() => {
    if (data.length === 0) {
      var apiAddress = getBase() + "cart.php?usersid=" + cookies["userid"];
      axios({ method: "get", responseType: "json", url: apiAddress })
        .then(response => {
          if (response.status === 200) {
            let temp = response.data;
            if (temp[0]["error"] !== "no") toast.error(temp[0]["error"]);
            else if (temp[1]["total"] === 0) toast.info("Your cart is empty");
            else {
              temp.splice(0, 2);
              var t = 0;
              temp.forEach(i => { t += i.price * i.quantity; });
              setTotal(t);
              setData(temp);
            }
          }
        })
        .catch(() => navigate("/error"));
    }
  });

  return (
    <>
      <Menu />

      {/* Page hero */}
      <div className="ss-page-hero">
        <div className="container">
          <div className="ss-page-hero__inner">
            <div className="ss-page-hero__icon"><FiShoppingCart /></div>
            <div>
              <h1 className="ss-page-hero__title">Shopping Cart</h1>
              <p className="ss-page-hero__sub">Review your items before checkout</p>
            </div>
          </div>
        </div>
      </div>

      <main className="ss-bg-body section-pad">
        <div className="container">
          <div className="row g-4">
            {/* Items */}
            <div className="col-lg-8">
              {data.length === 0 ? (
                <div className="ss-empty">
                  <div className="ss-empty__icon"><FiShoppingCart /></div>
                  <h3>Your cart is empty</h3>
                  <p>Add some products to get started!</p>
                  <a href="/" className="ss-btn ss-btn--primary" style={{ marginTop: "8px" }}>
                    Continue Shopping
                  </a>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {data.map(item => (
                    <div key={item.cartid} className="ss-cart-item">
                      <div className="ss-cart-item__img">
                        <ImageWithFallback
                          src={getBaseImage() + "product/" + item.photo}
                          alt={item.title}
                        />
                      </div>
                      <div className="ss-cart-item__info">
                        <h3 className="ss-cart-item__name">{item.title}</h3>
                        <div className="ss-cart-item__pricing">
                          <span className="ss-cart-item__unit">₹{item.price}</span>
                          <span className="ss-cart-item__sep">× {item.quantity}</span>
                          <span className="ss-cart-item__total">= ₹{item.price * item.quantity}</span>
                        </div>
                      </div>
                      <button
                        className="ss-cart-item__del"
                        onClick={() => DeleteFromCart(item.cartid, item.price, item.quantity)}
                        title="Remove from cart"
                      >
                        <FiTrash />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Summary */}
            <div className="col-lg-4">
              <div className="ss-cart-summary">
                <h3 className="ss-cart-summary__title">Order Summary</h3>

                <div className="ss-cart-summary__row">
                  <span>Subtotal ({data.length} items)</span>
                  <span>₹{total}</span>
                </div>
                <div className="ss-cart-summary__row">
                  <span>Shipping</span>
                  <span style={{ color: "#22c55e", fontWeight: 700 }}>Free</span>
                </div>
                <div className="ss-cart-summary__row">
                  <span>Tax</span>
                  <span>Included</span>
                </div>

                <div className="ss-cart-summary__divider" />

                <div className="ss-cart-summary__total">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>

                <button
                  className="ss-btn ss-btn--primary"
                  style={{ width: "100%", marginTop: "20px", fontSize: "1rem", padding: "14px" }}
                  onClick={() => setShowCheckout(true)}
                  disabled={data.length === 0}
                >
                  <FiCreditCard /> Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {showCheckout && (
        <Checkout
          total={total}
          cartItems={data}
          onClose={() => setShowCheckout(false)}
          onSuccess={handleCheckoutSuccess}
        />
      )}
    </>
  );
}
