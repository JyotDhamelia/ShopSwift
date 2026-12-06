import Menu from "./Menu";
import Footer from "./Footer";
import Checkout from "./Checkout";
import { useEffect, useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import { isAuthenticated } from "../helpers/authStorage";
import { toast } from "../helpers/toastHelper";
import { FiTrash, FiCreditCard, FiShoppingCart, FiMinus, FiPlus } from "react-icons/fi";
import ImageWithFallback from "./ImageWithFallback";
import "../css/styles.css";

export default function Cart() {
  const [items, setItems] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadCart = useCallback(async () => {
    try {
      const res = await api.get("/cart");
      const cart = res.data.data || { items: [], subtotal: 0 };
      setItems(cart.items || []);
      setSubtotal(cart.subtotal || 0);
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to load cart."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }
    loadCart();
  }, [navigate, loadCart]);

  const updateQty = async (cartItemId, nextQty) => {
    if (nextQty < 1) return;
    try {
      const res = await api.patch(`/cart/${cartItemId}`, { quantity: nextQty });
      const cart = res.data.data;
      setItems(cart.items || []);
      setSubtotal(cart.subtotal || 0);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const DeleteFromCart = async (cartItemId) => {
    try {
      const res = await api.delete(`/cart/${cartItemId}`);
      const cart = res.data.data;
      setItems(cart.items || []);
      setSubtotal(cart.subtotal || 0);
      toast.success("Item removed from cart");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleCheckoutSuccess = () => {
    setShowCheckout(false);
    setItems([]);
    setSubtotal(0);
  };

  return (
    <>
      <Menu />

      <div className="ss-page-hero">
        <div className="container">
          <div className="ss-page-hero__inner">
            <div className="ss-page-hero__icon"><FiShoppingCart /></div>
            <div>
              <h1 className="ss-page-hero__title">Shopping Cart</h1>
              <p className="ss-page-hero__sub">
                {items.length} item{items.length !== 1 ? "s" : ""} in your cart
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="section-pad ss-bg-body">
        <div className="container">
          {loading ? (
            <div className="skeleton" style={{ height: 220 }} />
          ) : items.length === 0 ? (
            <div className="ss-empty">
              <div className="ss-empty__icon"><FiShoppingCart /></div>
              <h3>Your cart is empty</h3>
              <p>Looks like you haven't added anything yet. Explore our store!</p>
              <Link to="/products" className="ss-btn ss-btn--primary">Start Shopping</Link>
            </div>
          ) : (
            <div className="row g-4 align-items-start">
              <div className="col-lg-8">
                <div className="d-flex flex-column gap-3">
                  {items.map((item) => (
                    <div key={item.id} className="ss-cart-item">
                      <div className="ss-cart-item__img">
                        <ImageWithFallback
                          src={item.product.imageUrl}
                          alt={item.product.title}
                        />
                      </div>

                      <div className="ss-cart-item__info">
                        <Link to={`/product-detail/${item.product.id}`} className="ss-cart-item__title">
                          {item.product.title}
                        </Link>
                        <div className="ss-cart-item__meta">
                          Unit price: ₹{item.product.price}
                        </div>
                        <div className="ss-qty-stepper mt-2">
                          <button
                            type="button"
                            className="ss-qty-btn"
                            disabled={item.quantity <= 1}
                            onClick={() => updateQty(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            <FiMinus size={13} />
                          </button>
                          <span className="ss-qty-val">{item.quantity}</span>
                          <button
                            type="button"
                            className="ss-qty-btn"
                            disabled={item.quantity >= item.product.stock}
                            onClick={() => updateQty(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            <FiPlus size={13} />
                          </button>
                        </div>
                      </div>

                      <div className="ss-cart-item__price">
                        ₹{item.product.price * item.quantity}
                      </div>

                      <button
                        className="ss-btn-del"
                        onClick={() => DeleteFromCart(item.id)}
                        title="Remove"
                      >
                        <FiTrash size={14} /> Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-lg-4">
                <div className="ss-cart-summary">
                  <h2 className="ss-cart-summary__title">Order Summary</h2>
                  <div className="ss-cart-summary__row">
                    <span>Subtotal ({items.length} items)</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="ss-cart-summary__row">
                    <span>Shipping</span>
                    <span style={{ color: "#16a34a", fontWeight: 600 }}>Free</span>
                  </div>
                  <div className="ss-cart-summary__row ss-cart-summary__row--total">
                    <span>Total</span>
                    <span>₹{subtotal}</span>
                  </div>

                  <button
                    className="ss-btn ss-btn--primary w-100 mt-4"
                    style={{ height: "50px", justifyContent: "center", fontSize: "0.95rem" }}
                    onClick={() => setShowCheckout(true)}
                  >
                    <FiCreditCard /> Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {showCheckout && (
        <Checkout
          total={subtotal}
          onClose={() => setShowCheckout(false)}
          onSuccess={handleCheckoutSuccess}
        />
      )}

      <Footer />
    </>
  );
}
