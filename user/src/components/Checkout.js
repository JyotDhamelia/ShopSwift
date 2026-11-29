import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { FiCreditCard, FiShield } from "react-icons/fi";
import { toast } from "../helpers/toastHelper";
import { useNavigate } from "react-router-dom";
import "../css/styles.css";

const STRIPE_KEY = "YOUR_STRIPE_PUBLISHABLE_KEY";
const stripePromise = STRIPE_KEY.startsWith("pk_test_") ? loadStripe(STRIPE_KEY) : null;

function CheckoutForm({ total, cartItems, onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const navigate = useNavigate();
  const isDemoMode = !STRIPE_KEY.startsWith("pk_test_");

  const saveOrder = () => {
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.unshift({
      id: "ORD" + Date.now(),
      date: new Date().toISOString(),
      total,
      items: cartItems || [],
      status: "completed",
    });
    localStorage.setItem("orders", JSON.stringify(orders));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setProcessing(true);

    if (isDemoMode) {
      if (!cardNumber || !expiry || !cvc) {
        toast.error("Please fill all card details");
        setProcessing(false);
        return;
      }
      setTimeout(() => {
        saveOrder();
        toast.success("Payment successful! Order placed.");
        setProcessing(false);
        onSuccess();
        navigate("/");
      }, 1500);
      return;
    }

    if (!elements) { setProcessing(false); return; }
    const cardElement = elements.getElement(CardElement);
    const { error } = await stripe.createPaymentMethod({ type: "card", card: cardElement });
    if (error) { toast.error(error.message); setProcessing(false); }
    else {
      setTimeout(() => {
        saveOrder();
        toast.success("Payment successful! Order placed.");
        setProcessing(false);
        onSuccess();
        navigate("/");
      }, 1500);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="ss-checkout-form">
      {/* Modal header */}
      <div className="ss-modal__header">
        <div className="ss-modal__header-icon"><FiShield /></div>
        <h3 className="ss-modal__title">Secure Payment</h3>
      </div>

      {isDemoMode ? (
        <>
          <div className="ss-form-group">
            <label className="ss-form-label">Card Number</label>
            <input
              type="text"
              className="ss-form-input"
              placeholder="4242 4242 4242 4242"
              value={cardNumber}
              onChange={e => setCardNumber(e.target.value.replace(/\s/g, "").replace(/(.{4})/g, "$1 ").trim())}
              maxLength="19"
              required
            />
          </div>

          <div className="ss-checkout-row">
            <div className="ss-form-group" style={{ margin: 0 }}>
              <label className="ss-form-label">Expiry Date</label>
              <input
                type="text" className="ss-form-input" placeholder="MM/YY"
                value={expiry}
                onChange={e => {
                  let v = e.target.value.replace(/\D/g, "");
                  if (v.length <= 4) setExpiry(v.length >= 2 ? v.slice(0, 2) + "/" + v.slice(2) : v);
                }}
                maxLength="5" required
              />
            </div>
            <div className="ss-form-group" style={{ margin: 0 }}>
              <label className="ss-form-label">CVC</label>
              <input
                type="text" className="ss-form-input" placeholder="123"
                value={cvc}
                onChange={e => setCvc(e.target.value.replace(/\D/g, ""))}
                maxLength="3" required
              />
            </div>
          </div>

          <div className="ss-checkout-info">
            <strong>Demo mode:</strong> Use test card <code>4242 4242 4242 4242</code>,
            any future expiry date, and any 3-digit CVC.
          </div>
        </>
      ) : (
        <>
          <div style={{
            padding: "16px",
            border: "1.5px solid var(--border-color)",
            borderRadius: "var(--radius-sm)",
            background: "var(--bg-surface)"
          }}>
            <CardElement options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "var(--text-primary)",
                  "::placeholder": { color: "var(--text-muted)" }
                },
                invalid: { color: "#ef4444" }
              }
            }} />
          </div>
          <div className="ss-checkout-info">
            <strong>Test card:</strong> 4242 4242 4242 4242 | Any future date | Any 3-digit CVC
          </div>
        </>
      )}

      {/* Total */}
      <div className="ss-checkout-total">
        <span className="ss-checkout-total__label">Total Amount</span>
        <span className="ss-checkout-total__amount">₹{total}</span>
      </div>

      <button type="submit" className="ss-btn-submit" disabled={processing}>
        {processing ? (
          "Processing…"
        ) : (
          <><FiCreditCard style={{ marginRight: "8px" }} /> Pay ₹{total}</>
        )}
      </button>
    </form>
  );
}

export default function Checkout({ total, cartItems, onClose, onSuccess }) {
  return (
    <div className="ss-modal-overlay" onClick={onClose}>
      <div className="ss-modal" onClick={e => e.stopPropagation()}>
        <button className="ss-modal__close" onClick={onClose}>×</button>
        <Elements stripe={stripePromise}>
          <CheckoutForm total={total} cartItems={cartItems} onSuccess={onSuccess} />
        </Elements>
      </div>
    </div>
  );
}
