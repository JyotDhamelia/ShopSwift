import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import api, { getErrorMessage } from "../services/api";
import showError from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import IsLogedIn from "../helpers/FunctionalCookies";
import { FiUser, FiMail, FiPhone, FiCreditCard, FiArrowLeft, FiUsers } from "react-icons/fi";

function AdminViewUserDetails() {
  IsLogedIn();

  const { userid } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get(`/admin/users/${userid}`)
      .then((res) => setUser(res.data.data))
      .catch((err) => showError(getErrorMessage(err, "Error fetching user details.")));
  }, [userid]);

  return (
    <>
      <AdminMenu />
      <ToastContainer />
      <div className="adm-page">
        <div className="adm-page-hero">
          <div className="adm-page-hero__icon"><FiUser /></div>
          <div>
            <h1 className="adm-page-hero__title">User Details</h1>
            <p className="adm-page-hero__sub">Profile information for user #{userid}</p>
          </div>
        </div>

        <div className="adm-card adm-form-card adm-form-card--narrow">
          <div className="adm-card__head">
            <h2 className="adm-card__title"><FiUsers /> Account Profile</h2>
          </div>
          <div className="adm-card__body">
            {user && (
              <>
                <div className="adm-user-avatar">
                  <div className="adm-user-avatar__circle">
                    {(user.name || user.email || "U").charAt(0).toUpperCase()}
                  </div>
                </div>

                <div className="adm-detail-row">
                  <span className="adm-detail-label"><FiCreditCard /> User ID</span>
                  <span className="adm-detail-value">
                    <span className="adm-badge adm-badge--orange">#{user.id}</span>
                  </span>
                </div>
                <div className="adm-detail-row">
                  <span className="adm-detail-label"><FiUser /> Name</span>
                  <span className="adm-detail-value">{user.name}</span>
                </div>
                <div className="adm-detail-row">
                  <span className="adm-detail-label"><FiMail /> Email Address</span>
                  <span className="adm-detail-value">{user.email}</span>
                </div>
                <div className="adm-detail-row">
                  <span className="adm-detail-label"><FiPhone /> Mobile Number</span>
                  <span className="adm-detail-value">{user.mobile || "—"}</span>
                </div>
              </>
            )}

            <div className="adm-form-actions" style={{ marginTop: "2rem" }}>
              <Link to="/admin-users" className="adm-btn adm-btn--ghost">
                <FiArrowLeft /> Back to Users
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default AdminViewUserDetails;
