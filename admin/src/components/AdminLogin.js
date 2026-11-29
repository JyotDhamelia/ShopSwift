import React, { useState } from "react";
import BaseAddress from "../helpers/BaseAddress";
import { useCookies } from "react-cookie";
import axios from "axios";
import { Link } from "react-router-dom";
import showError from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiLogIn } from "react-icons/fi";
import BrandLogo from "./BrandLogo";

function AdminLogin() {
  let [email, setEmail] = useState("");
  let [Password, setPassword] = useState("");
  let [, setCookies] = useCookies(["user"]);

  let ConfirmLogin = e => {
    e.preventDefault();
    var ApiAddress = BaseAddress() + "admin_login.php";
    var formData = new FormData();
    formData.append("email", email);
    formData.append("password", Password);

    axios({ method: "post", url: ApiAddress, encType: "json", data: formData })
      .then(response => {
        if (response.status === 200) {
          let data = response.data;
          if (data[0]["error"] !== "no") showError(data[0]["error"]);
          else if (data[1]["success"] === "yes") {
            setCookies("userid", data[3]["id"], { path: "/" });
            window.location = "/admin-home";
          } else if (data[1]["success"] === "no") showError(data[2]["message"]);
        }
      })
      .catch(() => showError("Something went wrong. Please contact the developer."));
  };

  return (
    <>
      <ToastContainer />
      <div className="adm-auth-wrap">
        <div className="adm-auth-card">
          <BrandLogo variant="auth" />

          <h1 className="adm-auth-title">Admin Portal</h1>
          <p className="adm-auth-sub">Sign in to manage your store</p>

          <form method="post" encType="multipart/form-data" onSubmit={ConfirmLogin}>
            <div className="adm-form-group">
              <label className="adm-form-label" htmlFor="adm-email">Email address</label>
              <input
                id="adm-email" type="email" className="adm-form-input"
                placeholder="admin@shopswift.com" required
                value={email} onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div className="adm-form-group">
              <label className="adm-form-label" htmlFor="adm-pw">Password</label>
              <input
                id="adm-pw" type="password" className="adm-form-input"
                placeholder="••••••••" required
                value={Password} onChange={e => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="adm-btn adm-btn--primary" style={{ width: "100%", padding: "13px", fontSize: "0.95rem" }}>
              <FiLogIn /> Sign In to Admin
            </button>
          </form>

          <p style={{ textAlign: "center", marginTop: "20px", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
            Forgot access?{" "}
            <Link to="/admin-forgot-password" style={{ color: "var(--clr-orange-500)", fontWeight: 600, textDecoration: "none" }}>
              Recover Account
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default AdminLogin;
