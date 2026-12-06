import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import { setAdminSession } from "../helpers/adminAuth";
import showError from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiLogIn } from "react-icons/fi";
import BrandLogo from "./BrandLogo";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const ConfirmLogin = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.post("/auth/admin/login", { email, password });
      const { user, token } = res.data.data;
      setAdminSession({ user, token });
      navigate("/admin-home");
    } catch (err) {
      showError(getErrorMessage(err, "Invalid admin credentials."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="adm-auth-wrap">
        <div className="adm-auth-card">
          <BrandLogo variant="auth" />
          <h1 className="adm-auth-title">Admin Sign In</h1>
          <p className="adm-auth-sub">Enter your admin credentials to manage the store</p>

          <form onSubmit={ConfirmLogin}>
            <div className="adm-form-group">
              <label className="adm-form-label" htmlFor="adm-email">Email Address</label>
              <input
                id="adm-email"
                type="email"
                className="adm-form-input"
                placeholder="admin@shopswift.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="adm-form-group">
              <label className="adm-form-label" htmlFor="adm-pw">Password</label>
              <input
                id="adm-pw"
                type="password"
                className="adm-form-input"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="adm-btn adm-btn--primary"
              style={{ width: "100%", padding: "13px", fontSize: "0.95rem" }}
            >
              <FiLogIn /> {submitting ? "Signing in..." : "Sign In to Admin"}
            </button>
          </form>

          <p style={{ textAlign: "center", marginTop: "20px", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
            Need to update your password?{" "}
            <Link to="/admin-change-password" style={{ color: "var(--clr-orange-500)", fontWeight: 600, textDecoration: "none" }}>
              Security Settings
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default AdminLogin;
