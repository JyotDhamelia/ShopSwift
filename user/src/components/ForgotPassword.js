import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import { isAuthenticated } from "../helpers/authStorage";
import { toast } from "../helpers/toastHelper";
import { FiShoppingBag, FiLock } from "react-icons/fi";
import "../css/styles.css";

export default function ForgotPassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const loggedIn = isAuthenticated();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!loggedIn) {
      toast.info("Please sign in first to change your password.");
      navigate("/login");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.patch("/auth/change-password", {
        currentPassword,
        newPassword,
      });
      toast.success(res.data.message || "Password updated successfully.");
      navigate("/");
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not update password."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="ss-auth-wrap">
      <div className="ss-auth-panel">
        <Link to="/" className="ss-auth-panel__logo">
          <div className="ss-auth-panel__logo-icon"><FiShoppingBag /></div>
          <span className="ss-auth-panel__logo-name">ShopSwift</span>
        </Link>
        <h2 className="ss-auth-panel__headline">
          Keep your account secure
        </h2>
        <p className="ss-auth-panel__sub">
          Update your password anytime to keep your ShopSwift orders and saved items protected.
        </p>
      </div>

      <div className="ss-auth-form-wrap">
        <div className="ss-auth-card">
          <h1 className="ss-auth-card__title">Change password</h1>
          <p className="ss-auth-card__sub">Enter your current and new password</p>

          <form onSubmit={handleSubmit}>
            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="fp-cur">Current password</label>
              <input
                id="fp-cur" type="password" className="ss-form-input"
                placeholder="Enter current password" required
                value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>

            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="fp-pw">New password</label>
              <input
                id="fp-pw" type="password" className="ss-form-input"
                placeholder="Minimum 6 characters" required
                value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>

            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="fp-cpw">Confirm new password</label>
              <input
                id="fp-cpw" type="password" className="ss-form-input"
                placeholder="Re-enter new password" required
                value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="ss-btn-submit" disabled={submitting}>
              <FiLock style={{ marginRight: "8px" }} />
              {submitting ? "Updating..." : "Update Password"}
            </button>
          </form>

          <p className="ss-auth-footer">
            Back to <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
