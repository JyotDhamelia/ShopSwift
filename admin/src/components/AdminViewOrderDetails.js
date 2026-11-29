import React, { useEffect, useState } from "react";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import BaseAddress from "../helpers/BaseAddress";
import axios from "axios";
import showError from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import IsLogedIn from "../helpers/FunctionalCookies";
import { Link } from "react-router-dom";
import { FiShoppingBag, FiUser, FiMapPin, FiCalendar, FiDollarSign, FiCheckCircle, FiArrowLeft, FiPackage } from "react-icons/fi";

function AdminViewOrderDetails() {
  IsLogedIn();

  let [id, setId] = useState("");
  let [fullname, setFullname] = useState("");
  let [address1, setAddress1] = useState("");
  let [address2, setAddress2] = useState("");
  let [city, setCity] = useState("");
  let [pincode, setPincode] = useState("");
  let [billdate, setBilldate] = useState("");
  let [orderstatus, setOrderstatus] = useState("");
  let [ammount, setAmmount] = useState("");

  const statusColor = (status) => {
    if (!status) return "adm-badge--gray";
    const s = status.toLowerCase();
    if (s.includes("deliver")) return "adm-badge--green";
    if (s.includes("cancel")) return "adm-badge--red";
    if (s.includes("ship")) return "adm-badge--blue";
    return "adm-badge--orange";
  };

  let FetchOrders = function () {
    let url = window.location.href;
    let oid = url.substring(url.lastIndexOf("/") + 1);
    let apiAddress = BaseAddress() + "orders.php?id=" + oid;
    axios({ url: apiAddress, method: "get", responseType: "json" })
      .then((response) => {
        if (response.status === 200) {
          let data = response.data;
          if (data[0]["error"] !== "no") { showError("Error fetching order"); return; }
          if (data[1]["total"] === 0) { showError("No order found"); return; }
          const found = response.data.find((obj) => obj.id === oid);
          if (found) {
            setId(found.id);
            setFullname(found.fullname);
            setAddress1(found.address1);
            setAddress2(found.address2);
            setCity(found.city);
            setPincode(found.pincode);
            setBilldate(found.billdate);
            setOrderstatus(found.orderstatus);
            setAmmount(found.amount);
          }
        }
      })
      .catch(() => showError("Oops! Something went wrong."));
  };

  useEffect(() => { FetchOrders(); }, []);

  return (
    <>
      <AdminMenu />
      <ToastContainer />
      <div className="adm-page">
        <div className="adm-page-hero">
          <div className="adm-page-hero__icon"><FiShoppingBag /></div>
          <div>
            <h1 className="adm-page-hero__title">Order Details</h1>
            <p className="adm-page-hero__sub">Full information for order #{id}</p>
          </div>
        </div>

        <div className="adm-detail-grid">
          {/* Customer Info */}
          <div className="adm-card">
            <div className="adm-card__head">
              <h2 className="adm-card__title"><FiUser /> Customer Information</h2>
            </div>
            <div className="adm-card__body">
              <div className="adm-detail-row">
                <span className="adm-detail-label">Full Name</span>
                <span className="adm-detail-value">{fullname}</span>
              </div>
              <div className="adm-detail-row">
                <span className="adm-detail-label"><FiMapPin /> Address</span>
                <span className="adm-detail-value">
                  {address1}{address2 ? ", " + address2 : ""}<br />
                  {city} - {pincode}
                </span>
              </div>
            </div>
          </div>

          {/* Order Info */}
          <div className="adm-card">
            <div className="adm-card__head">
              <h2 className="adm-card__title"><FiPackage /> Order Summary</h2>
            </div>
            <div className="adm-card__body">
              <div className="adm-detail-row">
                <span className="adm-detail-label">Order ID</span>
                <span className="adm-detail-value">
                  <span className="adm-badge adm-badge--orange">#{id}</span>
                </span>
              </div>
              <div className="adm-detail-row">
                <span className="adm-detail-label"><FiCalendar /> Order Date</span>
                <span className="adm-detail-value">{billdate}</span>
              </div>
              <div className="adm-detail-row">
                <span className="adm-detail-label"><FiCheckCircle /> Status</span>
                <span className="adm-detail-value">
                  <span className={`adm-badge ${statusColor(orderstatus)}`}>{orderstatus}</span>
                </span>
              </div>
              <div className="adm-detail-row">
                <span className="adm-detail-label"><FiDollarSign /> Total Amount</span>
                <span className="adm-detail-value adm-detail-value--price">₹{ammount}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="adm-form-actions" style={{ marginTop: "1.5rem" }}>
          <Link to="/admin-orders" className="adm-btn adm-btn--ghost">
            <FiArrowLeft /> Back to Orders
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default AdminViewOrderDetails;
