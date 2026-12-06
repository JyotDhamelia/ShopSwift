import React, { useState } from "react";
import { FiCreditCard, FiShield } from "react-icons/fi";
import api, { getErrorMessage } from "../services/api";
import { toast } from "../helpers/toastHelper";
import { useNavigate } from "react-router-dom";
import CustomSelect from "./CustomSelect";
import "../css/styles.css";

export default function Checkout({ total, onClose, onSuccess }) {
  const [fullName, setFullName] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/orders", {
        fullName,
        address1,
        address2,
        city,
        pincode,
        paymentMethod,
      });
      toast.success(res.data.message || "Order placed successfully!");
      if (onSuccess) onSuccess();
      navigate("/orders");
    } catch (err) {
      toast.error(getErrorMessage(err, "Checkout failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ss-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ss-modal">
        <div className="ss-modal__head">
          <div className="ss-modal__title">
            <FiCreditCard /> Complete Your Order
          </div>
          <button className="ss-modal__close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <form onSubmit={handleSubmit} className="ss-checkout-form">
          <div className="ss-form-group">
            <label className="ss-form-label" htmlFor="chk-name">Full Name</label>
            <input
              id="chk-name"
              type="text"
              className="ss-form-input"
              placeholder="Recipient's full name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div className="ss-form-group">
            <label className="ss-form-label" htmlFor="chk-addr1">Address Line 1</label>
            <input
              id="chk-addr1"
              type="text"
              className="ss-form-input"
              placeholder="House / Flat / Street"
              required
              value={address1}
              onChange={(e) => setAddress1(e.target.value)}
            />
          </div>

          <div className="ss-form-group">
            <label className="ss-form-label" htmlFor="chk-addr2">Address Line 2 (Optional)</label>
            <input
              id="chk-addr2"
              type="text"
              className="ss-form-input"
              placeholder="Landmark / Area"
              value={address2}
              onChange={(e) => setAddress2(e.target.value)}
            />
          </div>

          <div className="ss-checkout-row">
            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="chk-city">City</label>
              <input
                id="chk-city"
                type="text"
                className="ss-form-input"
                placeholder="City"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="chk-pin">Pincode</label>
              <input
                id="chk-pin"
                type="text"
                className="ss-form-input"
                placeholder="380001"
                required
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
              />
            </div>
          </div>

          <div className="ss-form-group">
            <label className="ss-form-label">Payment Method</label>
            <CustomSelect
              value={paymentMethod}
              onChange={setPaymentMethod}
              ariaLabel="Payment Method"
              options={[
                { value: "cod", label: "Cash on Delivery" },
                { value: "card", label: "Card (Test Mode)" },
              ]}
            />
          </div>

          <div className="ss-checkout-info">
            <FiShield size={16} />
            <span>Prices & stock are verified securely on the server at checkout.</span>
          </div>

          <div className="ss-checkout-total">
            <span className="ss-checkout-total__label">Total Amount</span>
            <span className="ss-checkout-total__amount">₹{total}</span>
          </div>

          <button type="submit" disabled={loading} className="ss-btn-submit">
            {loading ? "Placing Order..." : `Place Order — ₹${total}`}
          </button>
        </form>
      </div>
    </div>
  );
}
