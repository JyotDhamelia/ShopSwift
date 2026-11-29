import React from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useState } from "react";
import BaseAddress from "../helpers/BaseAddress";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import { FiLock, FiSave, FiArrowLeft } from "react-icons/fi";

function AdminForgotPassword() {
  let [currentPassword, setCurrentPassword] = useState("");
  let [newPassword, setNewPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");
  let [cookies] = useCookies("user");

  let ChangePassword = function (event) {
    event.preventDefault();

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
      .then((response) => {
        if (response.status === 200) {
          let data = response.data;
          if (data[0]["error"] !== "no") {
            showError("Error while changing password");
          } else if (data[1]["success"] === "yes") {
            showMessage(data[2]["message"]);
            window.location = "/admin-home";
          }
        }
      })
      .catch(() => showError("Oops! Something went wrong."));
  };

  return (
    <>
      <AdminMenu />
      <ToastContainer />
      <div className="adm-page">
        <div className="adm-page-hero">
          <div className="adm-page-hero__icon"><FiLock /></div>
          <div>
            <h1 className="adm-page-hero__title">Change Password</h1>
            <p className="adm-page-hero__sub">Update your admin account password</p>
          </div>
        </div>

        <div className="adm-card adm-form-card adm-form-card--narrow">
          <div className="adm-card__head">
            <h2 className="adm-card__title"><FiLock /> Security Settings</h2>
          </div>
          <div className="adm-card__body">
            <form method="post" encType="multipart/form-data" onSubmit={(e) => ChangePassword(e)}>
              <div className="adm-form-group">
                <label className="adm-form-label">Current Password</label>
                <input
                  type="password"
                  className="adm-form-input"
                  name="currentpassword"
                  id="currentpassword"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>
              <div className="adm-form-group">
                <label className="adm-form-label">New Password</label>
                <input
                  type="password"
                  className="adm-form-input"
                  name="newpassword"
                  id="newpassword"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
              <div className="adm-form-group">
                <label className="adm-form-label">Confirm New Password</label>
                <input
                  type="password"
                  className="adm-form-input"
                  name="confirmPassword"
                  id="confirmPassword"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              <div className="adm-form-actions adm-form-actions--spread">
                <Link to="/admin-home" className="adm-btn adm-btn--ghost">
                  <FiArrowLeft /> Cancel
                </Link>
                <button type="submit" className="adm-btn adm-btn--primary">
                  <FiSave /> Save Password
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default AdminForgotPassword;
