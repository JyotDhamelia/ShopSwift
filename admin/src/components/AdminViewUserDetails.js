import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import BaseAddress from "../helpers/BaseAddress";
import axios from "axios";
import showError from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import IsLogedIn from "../helpers/FunctionalCookies";
import { FiUser, FiMail, FiPhone, FiCreditCard, FiArrowLeft, FiUsers } from "react-icons/fi";

function AdminViewUserDetails() {
  IsLogedIn();

  let [id, setId] = useState("");
  let [email, setEmail] = useState("");
  let [mobile, setMobile] = useState("");

  let FetchUsers = function () {
    let url = window.location.href;
    let uid = url.substring(url.lastIndexOf("/") + 1);
    let apiAddress = BaseAddress() + "users.php?id=" + uid;
    axios({ url: apiAddress, method: "get", responseType: "json" })
      .then((response) => {
        if (response.status === 200) {
          let data = response.data;
          if (data[0]["error"] !== "no") { showError("Error fetching user"); return; }
          if (data[1]["total"] === 0) { showError("No user found"); return; }
          const found = response.data.find((obj) => obj.id === uid);
          if (found) {
            setId(found.id);
            setEmail(found.email);
            setMobile(found.mobile);
          }
        }
      })
      .catch(() => showError("Oops! Something went wrong."));
  };

  useEffect(() => { FetchUsers(); }, []);

  return (
    <>
      <AdminMenu />
      <ToastContainer />
      <div className="adm-page">
        <div className="adm-page-hero">
          <div className="adm-page-hero__icon"><FiUser /></div>
          <div>
            <h1 className="adm-page-hero__title">User Details</h1>
            <p className="adm-page-hero__sub">Profile information for user #{id}</p>
          </div>
        </div>

        <div className="adm-card adm-form-card adm-form-card--narrow">
          <div className="adm-card__head">
            <h2 className="adm-card__title"><FiUsers /> Account Profile</h2>
          </div>
          <div className="adm-card__body">
            <div className="adm-user-avatar">
              <div className="adm-user-avatar__circle">
                {email ? email.charAt(0).toUpperCase() : "U"}
              </div>
            </div>

            <div className="adm-detail-row">
              <span className="adm-detail-label"><FiCreditCard /> User ID</span>
              <span className="adm-detail-value">
                <span className="adm-badge adm-badge--orange">#{id}</span>
              </span>
            </div>
            <div className="adm-detail-row">
              <span className="adm-detail-label"><FiMail /> Email Address</span>
              <span className="adm-detail-value">{email}</span>
            </div>
            <div className="adm-detail-row">
              <span className="adm-detail-label"><FiPhone /> Mobile Number</span>
              <span className="adm-detail-value">{mobile}</span>
            </div>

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
