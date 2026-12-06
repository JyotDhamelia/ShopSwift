import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import { setAuthSession } from "../helpers/authStorage";
import { toast } from "../helpers/toastHelper";
import { FiShoppingBag, FiLogIn, FiEye, FiEyeOff } from "react-icons/fi";
import "../css/styles.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const VerifyLogin = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      const { user, token } = res.data.data;
      setAuthSession({ user, token });
      toast.success(res.data.message || "Logged in successfully!");
      navigate("/");
    } catch (err) {
      toast.error(getErrorMessage(err, "Invalid email or password."));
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
          Welcome back to smarter shopping
        </h2>
        <p className="ss-auth-panel__sub">
          Sign in to access your wishlist, track active orders, and check out in seconds.
        </p>
      </div>

      <div className="ss-auth-form-wrap">
        <div className="ss-auth-card">
          <h1 className="ss-auth-card__title">Sign in</h1>
          <p className="ss-auth-card__sub">Enter your email and password below</p>

          <form onSubmit={VerifyLogin}>
            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                className="ss-form-input"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="ss-form-group">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <label className="ss-form-label" htmlFor="login-pw" style={{ margin: 0 }}>Password</label>
                <Link to="/forgot-password" className="ss-form-link">Change password?</Link>
              </div>
              <div style={{ position: "relative" }}>
                <input
                  id="login-pw"
                  type={showPw ? "text" : "password"}
                  className="ss-form-input"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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

            <button type="submit" className="ss-btn-submit" disabled={submitting}>
              <FiLogIn style={{ marginRight: "8px" }} />
              {submitting ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="ss-auth-footer">
            Don't have an account? <Link to="/register">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
