import React, { useEffect, useState } from "react";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import axios from "axios";
import BaseAddress from "../helpers/BaseAddress";
import showError from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import { FiUsers, FiCreditCard, FiMail, FiPhone, FiEye } from "react-icons/fi";

function AdminUsers() {
  let [users, setUsers] = useState([]);
  let [userfetched, setUserfetched] = useState("false");

  let DisplayUsers = function (item) {
    return (
      <tr key={item.id} className="adm-table__row">
        <td className="adm-table__cell">
          <span className="adm-badge adm-badge--orange">#{item.id}</span>
        </td>
        <td className="adm-table__cell">{item.email}</td>
        <td className="adm-table__cell">{item.mobile}</td>
        <td className="adm-table__cell">
          <Link to={"/admin-view-users/" + item.id} className="adm-btn adm-btn--ghost adm-btn--sm">
            <FiEye /> View
          </Link>
        </td>
      </tr>
    );
  };

  let FetchUsers = function () {
    if (userfetched === "false") {
      let Apiaddress = BaseAddress() + "users.php";
      axios({ method: "get", url: Apiaddress, responseType: "json" })
        .then((response) => {
          if (response.status === 200) {
            let data = response.data;
            if (data[0]["error"] !== "no") {
              showError(data[0]["error"]);
            } else if (data[1]["total"] === 0) {
              showError("No Data Found");
            } else {
              data.splice(0, 2);
              setUsers(data);
              setUserfetched("true");
            }
          }
        })
        .catch(() => showError("Oops! Something went wrong."));
    }
  };

  useEffect(() => { FetchUsers(); });

  return (
    <>
      <AdminMenu />
      <ToastContainer />
      <div className="adm-page">
        <div className="adm-page-hero">
          <div className="adm-page-hero__icon"><FiUsers /></div>
          <div>
            <h1 className="adm-page-hero__title">Manage Users</h1>
            <p className="adm-page-hero__sub">{users.length} registered customers</p>
          </div>
        </div>

        <div className="adm-card">
          <div className="adm-card__body" style={{ padding: 0 }}>
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th className="adm-table__head"><FiCreditCard /> User ID</th>
                    <th className="adm-table__head"><FiMail /> Email</th>
                    <th className="adm-table__head"><FiPhone /> Mobile</th>
                    <th className="adm-table__head"><FiEye /> Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="adm-table__empty">
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    users.map((item) => DisplayUsers(item))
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

export default AdminUsers;
