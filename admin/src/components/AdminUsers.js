import React, { useEffect, useState } from "react";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import api, { getErrorMessage } from "../services/api";
import showError from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import IsLogedIn from "../helpers/FunctionalCookies";
import { FiUsers, FiCreditCard, FiMail, FiPhone, FiEye, FiShoppingBag } from "react-icons/fi";

function AdminUsers() {
  IsLogedIn();

  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/admin/users")
      .then((res) => setUsers(res.data.data || []))
      .catch((err) => showError(getErrorMessage(err, "Error loading users.")));
  }, []);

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
                    <th className="adm-table__head">Name</th>
                    <th className="adm-table__head"><FiMail /> Email</th>
                    <th className="adm-table__head"><FiPhone /> Mobile</th>
                    <th className="adm-table__head"><FiShoppingBag /> Orders</th>
                    <th className="adm-table__head"><FiEye /> Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="adm-table__empty">No users found.</td>
                    </tr>
                  ) : (
                    users.map((item) => (
                      <tr key={item.id} className="adm-table__row">
                        <td className="adm-table__cell">
                          <span className="adm-badge adm-badge--orange">#{item.id}</span>
                        </td>
                        <td className="adm-table__cell" style={{ fontWeight: 600 }}>{item.name}</td>
                        <td className="adm-table__cell">{item.email}</td>
                        <td className="adm-table__cell">{item.mobile || "—"}</td>
                        <td className="adm-table__cell">{item._count?.orders ?? 0}</td>
                        <td className="adm-table__cell">
                          <Link to={`/admin-view-users/${item.id}`} className="adm-btn adm-btn--ghost adm-btn--sm">
                            <FiEye /> View
                          </Link>
                        </td>
                      </tr>
                    ))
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
