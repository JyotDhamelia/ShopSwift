import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "../helpers/toastHelper";
import { FiShoppingBag, FiLock } from "react-icons/fi";
import "../css/styles.css";

export default function ForgotPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    if (!password || !confirmPassword) { toast.error("Please fill all fields"); return; }
    if (password !== confirmPassword) { toast.error("Passwords do not match"); return; }
    if (password.length < 6) { toast.error("Password must be at least 6 characters"); return; }

    toast.success("Password reset successful! Please login.");
    setTimeout(() => { window.location.href = "/login"; }, 2000);
  };

  return (
    <div className="ss-auth-wrap">
      {/* Left panel */}
      <div className="ss-auth-panel">
        <Link to="/" className="ss-auth-panel__logo">
          <div className="ss-auth-panel__logo-icon"><FiShoppingBag /></div>
          <span className="ss-auth-panel__logo-name">ShopSwift</span>
        </Link>
        <h2 className="ss-auth-panel__headline">
          Reset your password in seconds
        </h2>
        <p className="ss-auth-panel__sub">
          No worries — it happens to everyone. Enter a new password below to regain access to your account.
        </p>
        <span className="ss-auth-panel__emoji">🔐</span>
      </div>

      {/* Right form */}
      <div className="ss-auth-form-wrap">
        <div className="ss-auth-card">
          <h1 className="ss-auth-card__title">Reset password</h1>
          <p className="ss-auth-card__sub">Choose a strong new password</p>

          <form onSubmit={handleSubmit}>
            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="fp-pw">New password</label>
              <input
                id="fp-pw" type="password" className="ss-form-input"
                placeholder="Minimum 6 characters" required
                value={password} onChange={e => setPassword(e.target.value)}
              />
            </div>

            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="fp-cpw">Confirm new password</label>
              <input
                id="fp-cpw" type="password" className="ss-form-input"
                placeholder="Re-enter new password" required
                value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="ss-btn-submit">
              <FiLock style={{ marginRight: "8px" }} /> Reset Password
            </button>
          </form>

          <p className="ss-auth-footer">
            Remembered your password? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
