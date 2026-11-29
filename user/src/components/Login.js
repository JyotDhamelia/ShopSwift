import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCookies } from "react-cookie";
import { getBase } from "../helpers/Common";
import { toast } from "../helpers/toastHelper";
import { FiShoppingBag, FiLogIn, FiEye, FiEyeOff } from "react-icons/fi";
import "../css/styles.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  let [, setCookie] = useCookies(["user"]);
  const navigate = useNavigate();

  const LoginUser = e => {
    e.preventDefault();
    const data = new FormData();
    data.append("email", email);
    data.append("password", password);

    axios({ method: "post", responseType: "json", data, url: getBase() + "login.php" })
      .then(response => {
        if (response.status === 200) {
          const d = response.data;
          if (d[0]["error"] !== "no") toast.error(d[0]["error"]);
          else if (d[1]["success"] === "yes") {
            setCookie("userid", d[3]["id"]);
            toast.success("Login successful!");
            navigate("/");
          }
        }
      })
      .catch(() => toast.error("An error occurred. Please try again."));
  };

  return (
    <div className="ss-auth-wrap">
      {/* Left decorative panel */}
      <div className="ss-auth-panel">
        <Link to="/" className="ss-auth-panel__logo">
          <div className="ss-auth-panel__logo-icon"><FiShoppingBag /></div>
          <span className="ss-auth-panel__logo-name">ShopSwift</span>
        </Link>
        <h2 className="ss-auth-panel__headline">
          Welcome back to the best shopping experience
        </h2>
        <p className="ss-auth-panel__sub">
          Log in to access your cart, wishlist, and exclusive deals crafted just for you.
        </p>
        <span className="ss-auth-panel__emoji">🛍️</span>
      </div>

      {/* Right form */}
      <div className="ss-auth-form-wrap">
        <div className="ss-auth-card">
          <h1 className="ss-auth-card__title">Sign in</h1>
          <p className="ss-auth-card__sub">Enter your credentials to continue</p>

          <form autoComplete="off" onSubmit={LoginUser}>
            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                className="ss-form-input"
                placeholder="you@example.com"
                required
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div className="ss-form-group">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <label className="ss-form-label" htmlFor="login-pw" style={{ margin: 0 }}>Password</label>
                <Link to="/forgot-password" className="ss-form-link">Forgot password?</Link>
              </div>
              <div style={{ position: "relative" }}>
                <input
                  id="login-pw"
                  type={showPw ? "text" : "password"}
                  className="ss-form-input"
                  placeholder="••••••••"
                  required
                  onChange={e => setPassword(e.target.value)}
                  style={{ paddingRight: "44px" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(s => !s)}
                  style={{
                    position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer",
                    color: "var(--text-muted)", fontSize: "1rem", padding: 0
                  }}
                >
                  {showPw ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <button type="submit" className="ss-btn-submit">
              <FiLogIn style={{ marginRight: "8px" }} /> Sign In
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
