import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import { setAuthSession } from "../helpers/authStorage";
import { toast } from "../helpers/toastHelper";
import { FiShoppingBag, FiUserPlus, FiEye, FiEyeOff } from "react-icons/fi";
import "../css/styles.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const RegisterUser = async (e) => {
    e.preventDefault();
    if (password !== confirmpassword) {
      toast.error("Passwords do not match.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.post("/auth/register", { name, email, mobile, password });
      const { user, token } = res.data.data;
      setAuthSession({ user, token });
      toast.success(res.data.message || "Account created successfully!");
      navigate("/");
    } catch (err) {
      toast.error(getErrorMessage(err, "Registration failed."));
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
          Join thousands of happy shoppers today
        </h2>
        <p className="ss-auth-panel__sub">
          Create your account to start shopping, save wishlists, and track orders — all in one place.
        </p>
      </div>

      <div className="ss-auth-form-wrap">
        <div className="ss-auth-card">
          <h1 className="ss-auth-card__title">Create account</h1>
          <p className="ss-auth-card__sub">Fill in the details to get started</p>

          <form autoComplete="off" onSubmit={RegisterUser}>
            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="reg-name">Full name</label>
              <input
                id="reg-name" type="text" className="ss-form-input"
                placeholder="Your name" required
                value={name} onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="reg-email">Email address</label>
              <input
                id="reg-email" type="email" className="ss-form-input"
                placeholder="you@example.com" required
                value={email} onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="reg-mobile">Mobile number</label>
              <input
                id="reg-mobile" type="text" className="ss-form-input"
                placeholder="9876543210" required
                value={mobile} onChange={(e) => setMobile(e.target.value)}
              />
            </div>

            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="reg-pw">Password</label>
              <div style={{ position: "relative" }}>
                <input
                  id="reg-pw" type={showPw ? "text" : "password"} className="ss-form-input"
                  placeholder="Minimum 6 characters" required
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingRight: "44px" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  style={{
                    position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer",
                    color: "var(--text-muted)", fontSize: "1rem", padding: 0,
                  }}
                  aria-label="Toggle password visibility"
                >
                  {showPw ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="reg-cpw">Confirm password</label>
              <input
                id="reg-cpw" type="password" className="ss-form-input"
                placeholder="Re-enter password" required
                value={confirmpassword} onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="ss-btn-submit" disabled={submitting}>
              <FiUserPlus style={{ marginRight: "8px" }} />
              {submitting ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="ss-auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
