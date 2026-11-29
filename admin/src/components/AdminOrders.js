import React, { useEffect, useState } from "react";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import BaseAddress from "../helpers/BaseAddress";
import axios from "axios";
import showError from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import IsLogedIn from "../helpers/FunctionalCookies";
import { FiShoppingBag, FiCreditCard, FiUser, FiCalendar, FiDollarSign, FiCheckCircle, FiEye } from "react-icons/fi";

function AdminOrders() {
  IsLogedIn();

  let [orders, setOrders] = useState([]);
  let [orderfetched, setOrderfetched] = useState("false");

  const statusColor = (status) => {
    if (!status) return "adm-badge--gray";
    const s = status.toLowerCase();
    if (s.includes("deliver")) return "adm-badge--green";
    if (s.includes("cancel")) return "adm-badge--red";
    if (s.includes("ship")) return "adm-badge--blue";
    return "adm-badge--orange";
  };

  let DisplayOrders = function (item) {
    return (
      <tr key={item.id} className="adm-table__row">
        <td className="adm-table__cell">
          <span className="adm-badge adm-badge--orange">#{item.id}</span>
        </td>
        <td className="adm-table__cell">
          <div className="adm-table__stack">
            <strong>{item.fullname}</strong>
            <small>{item.address1}{item.address2 ? ", " + item.address2 : ""}</small>
            <small>{item.city} - {item.pincode}</small>
          </div>
        </td>
        <td className="adm-table__cell">{item.billdate}</td>
        <td className="adm-table__cell">
          <strong>₹{item.amount}</strong>
        </td>
        <td className="adm-table__cell">
          <span className={`adm-badge ${statusColor(item.orderstatus)}`}>
            {item.orderstatus}
          </span>
        </td>
        <td className="adm-table__cell">
          <Link to={"/admin-view-orders/" + item.id} className="adm-btn adm-btn--ghost adm-btn--sm">
            <FiEye /> View
          </Link>
        </td>
      </tr>
    );
  };

  let FetchOrders = function () {
    if (orderfetched === "false") {
      let Apiaddress = BaseAddress() + "orders.php";
      axios({ method: "get", url: Apiaddress, responseType: "json" })
        .then((response) => {
          if (response.status === 200) {
            let data = response.data;
            if (data[0]["error"] !== "no") {
              showError("Error while fetching orders");
            } else if (data[1]["total"] === 0) {
              showError("No Data Found");
            } else {
              data.splice(0, 2);
              setOrders(data);
              setOrderfetched("true");
            }
          }
        })
        .catch(() => showError("Oops! Something went wrong."));
    }
  };

  useEffect(() => { FetchOrders(); });

  return (
    <>
      <AdminMenu />
      <ToastContainer />
      <div className="adm-page">
        <div className="adm-page-hero">
          <div className="adm-page-hero__icon"><FiShoppingBag /></div>
          <div>
            <h1 className="adm-page-hero__title">Manage Orders</h1>
            <p className="adm-page-hero__sub">{orders.length} total orders</p>
          </div>
        </div>

        <div className="adm-card">
          <div className="adm-card__body" style={{ padding: 0 }}>
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th className="adm-table__head"><FiCreditCard /> Order ID</th>
                    <th className="adm-table__head"><FiUser /> Customer</th>
                    <th className="adm-table__head"><FiCalendar /> Date</th>
                    <th className="adm-table__head"><FiDollarSign /> Amount</th>
                    <th className="adm-table__head"><FiCheckCircle /> Status</th>
                    <th className="adm-table__head"><FiEye /> Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="adm-table__empty">
                        No orders found.
                      </td>
                    </tr>
                  ) : (
                    orders.map((item) => DisplayOrders(item))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default AdminOrders;
