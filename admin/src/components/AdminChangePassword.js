import React from "react";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useState } from "react";
import BaseAddress from "../helpers/BaseAddress";
import IsLogedIn from "../helpers/FunctionalCookies";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiKey, FiSave } from "react-icons/fi";

function ChangePassword() {
  IsLogedIn();

  let [currentPassword, setCurrentPassword] = useState("");
  let [newPassword, setNewPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");
  let [cookies] = useCookies("user");

  let HandleChangePassword = e => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showError("New Password & Confirm Password do not match.");
      return;
    }

    let apiAddress = BaseAddress() + "change_password.php";
    let formData = new FormData();
    formData.append("id", cookies["userid"]);
    formData.append("password", currentPassword);
    formData.append("newpassword", newPassword);

    axios({ url: apiAddress, method: "post", responseType: "json", data: formData })
      .then(response => {
        if (response.status === 200) {
          let data = response.data;
          if (data[0]["error"] !== "no") showError("Error occurred while changing password");
          else if (data[1]["success"] === "yes") {
            showMessage(data[2]["message"]);
            window.location = "/admin-home";
          }
        }
        window.location = "/admin-home";
      })
      .catch(() => showError("Something went wrong."));
  };

  return (
    <>
      <AdminMenu />
      <ToastContainer />

      <div className="adm-page-hero">
        <div className="container">
          <div className="adm-page-hero__inner">
            <div>
              <h1 className="adm-page-hero__title">Change Password</h1>
              <p className="adm-page-hero__sub">Update your admin account password</p>
            </div>
          </div>
        </div>
      </div>

      <main className="adm-page">
        <div className="container">
          <div className="adm-card" style={{ maxWidth: 480 }}>
            <div className="adm-card__head">
              <FiKey style={{ color: "var(--clr-orange-500)" }} />
              <span className="adm-card__title">Update Password</span>
            </div>
            <div className="adm-card__body">
              <form method="post" onSubmit={HandleChangePassword}>
                <div className="adm-form-group">
                  <label className="adm-form-label">Current Password</label>
                  <input
                    type="password" className="adm-form-input"
                    placeholder="••••••••" required
                    value={currentPassword} onChange={e => setCurrentPassword(e.target.value)}
                  />
                </div>
                <div className="adm-form-group">
                  <label className="adm-form-label">New Password</label>
                  <input
                    type="password" className="adm-form-input"
                    placeholder="••••••••" required
                    value={newPassword} onChange={e => setNewPassword(e.target.value)}
                  />
                </div>
                <div className="adm-form-group">
                  <label className="adm-form-label">Confirm New Password</label>
                  <input
                    type="password" className="adm-form-input"
                    placeholder="••••••••" required
                    value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                  />
                </div>
                <button type="submit" className="adm-btn adm-btn--primary" style={{ width: "100%", padding: "12px" }}>
                  <FiSave /> Save New Password
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ChangePassword;
