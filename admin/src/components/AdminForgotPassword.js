import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import { FiLock, FiSave, FiArrowLeft } from "react-icons/fi";

function AdminForgotPassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const ChangePassword = async (event) => {
    event.preventDefault();
    if (newPassword !== confirmPassword) {
      showError("New Password & Confirm Password do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.patch("/auth/change-password", {
        currentPassword,
        newPassword,
      });
      showMessage(res.data.message || "Password updated.");
      setTimeout(() => navigate("/admin-home"), 800);
    } catch (err) {
      showError(getErrorMessage(err, "Error while changing password."));
    } finally {
      setSubmitting(false);
    }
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
            <form onSubmit={ChangePassword}>
              <div className="adm-form-group">
                <label className="adm-form-label" htmlFor="currentpassword">Current Password</label>
                <input
                  type="password"
                  className="adm-form-input"
                  id="currentpassword"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>
              <div className="adm-form-group">
                <label className="adm-form-label" htmlFor="newpassword">New Password</label>
                <input
                  type="password"
                  className="adm-form-input"
                  id="newpassword"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
              <div className="adm-form-group">
                <label className="adm-form-label" htmlFor="confirmPassword">Confirm New Password</label>
                <input
                  type="password"
                  className="adm-form-input"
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
                <button type="submit" disabled={submitting} className="adm-btn adm-btn--primary">
                  <FiSave /> {submitting ? "Saving..." : "Save Password"}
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
