import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getBase } from "../helpers/Common";
import { toast } from "../helpers/toastHelper";
import { FiShoppingBag, FiUserPlus, FiEye, FiEyeOff } from "react-icons/fi";
import "../css/styles.css";

export default function Register() {
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const navigate = useNavigate();

  const RegisterUser = e => {
    e.preventDefault();
    if (password !== confirmpassword) {
      toast.error("Passwords do not match.");
      return;
    }
    const data = new FormData();
    data.append("email", email);
    data.append("mobile", mobile);
    data.append("password", password);

    axios({ method: "post", responseType: "json", data, url: getBase() + "register.php" })
      .then(response => {
        if (response.status === 200) {
          const d = response.data;
          if (d[0]["error"] !== "no") { toast.error(d[0]["error"]); return; }
          toast.success(d[2]["message"]);
          if (d[1]["success"] === "yes") navigate("/login");
        }
      })
      .catch(() => navigate("/error"));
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
          Join thousands of happy shoppers today
        </h2>
        <p className="ss-auth-panel__sub">
          Create your account to start shopping, save wishlists, and track orders — all in one place.
        </p>
        <span className="ss-auth-panel__emoji">🎁</span>
      </div>

      {/* Right form */}
      <div className="ss-auth-form-wrap">
        <div className="ss-auth-card">
          <h1 className="ss-auth-card__title">Create account</h1>
          <p className="ss-auth-card__sub">Fill in the details to get started</p>

          <form autoComplete="off" onSubmit={RegisterUser}>
            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="reg-email">Email address</label>
              <input
                id="reg-email" type="email" className="ss-form-input"
                placeholder="you@example.com" required
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="reg-mobile">Mobile number</label>
              <input
                id="reg-mobile" type="text" className="ss-form-input"
                placeholder="9876543210" required
                onChange={e => setMobile(e.target.value)}
              />
            </div>

            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="reg-pw">Password</label>
              <div style={{ position: "relative" }}>
                <input
                  id="reg-pw" type={showPw ? "text" : "password"} className="ss-form-input"
                  placeholder="Minimum 6 characters" required
                  onChange={e => setPassword(e.target.value)}
                  style={{ paddingRight: "44px" }}
                />
                <button type="button" onClick={() => setShowPw(s => !s)}
                  style={{
                    position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer",
                    color: "var(--text-muted)", fontSize: "1rem", padding: 0
                  }}>
                  {showPw ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div className="ss-form-group">
              <label className="ss-form-label" htmlFor="reg-cpw">Confirm password</label>
              <input
                id="reg-cpw" type="password" className="ss-form-input"
                placeholder="Re-enter password" required
                onChange={e => setConfirmPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="ss-btn-submit">
              <FiUserPlus style={{ marginRight: "8px" }} /> Create Account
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
