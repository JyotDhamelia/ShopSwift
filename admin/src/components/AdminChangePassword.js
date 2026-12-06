import React, { useState } from "react";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import IsLogedIn from "../helpers/FunctionalCookies";
import { FiKey, FiSave } from "react-icons/fi";

export default function AdminChangePassword() {
  IsLogedIn();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const ChangePassword = async (e) => {
    e.preventDefault();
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
      showMessage(res.data.message || "Password updated!");
      setTimeout(() => navigate("/admin-home"), 800);
    } catch (err) {
      showError(getErrorMessage(err, "Error changing password."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <AdminMenu />
      <ToastContainer />

      <main className="adm-page">
        <div className="adm-page-hero">
          <div className="adm-page-hero__icon"><FiKey /></div>
          <div>
            <h1 className="adm-page-hero__title">Change Password</h1>
            <p className="adm-page-hero__sub">Update your admin account password</p>
          </div>
        </div>

        <div className="adm-card adm-form-card adm-form-card--narrow">
          <div className="adm-card__head">
            <h2 className="adm-card__title"><FiKey /> Security Settings</h2>
          </div>
          <div className="adm-card__body">
            <form onSubmit={ChangePassword}>
              <div className="adm-form-group">
                <label className="adm-form-label" htmlFor="cp-cur">Current Password</label>
                <input
                  id="cp-cur"
                  type="password"
                  className="adm-form-input"
                  placeholder="••••••••"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>

              <div className="adm-form-group">
                <label className="adm-form-label" htmlFor="cp-new">New Password</label>
                <input
                  id="cp-new"
                  type="password"
                  className="adm-form-input"
                  placeholder="Minimum 6 characters"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              <div className="adm-form-group">
                <label className="adm-form-label" htmlFor="cp-conf">Confirm New Password</label>
                <input
                  id="cp-conf"
                  type="password"
                  className="adm-form-input"
                  placeholder="Re-enter new password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              <div className="adm-form-actions">
                <button type="submit" disabled={submitting} className="adm-btn adm-btn--primary">
                  <FiSave /> {submitting ? "Saving..." : "Save New Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
