import React, { useEffect, useState, useCallback } from "react";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import api, { getErrorMessage } from "../services/api";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import IsLogedIn from "../helpers/FunctionalCookies";
import { FiShoppingBag, FiCreditCard, FiUser, FiCalendar, FiDollarSign, FiCheckCircle, FiEye } from "react-icons/fi";
import CustomSelect from "./CustomSelect";

function AdminOrders() {
  IsLogedIn();

  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");

  const fetchOrders = useCallback(async () => {
    try {
      const res = await api.get("/orders", {
        params: statusFilter ? { status: statusFilter } : undefined,
      });
      setOrders(res.data.data || []);
    } catch (err) {
      showError(getErrorMessage(err, "Error fetching orders."));
    }
  }, [statusFilter]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleStatusChange = async (orderId, nextStatus) => {
    try {
      const res = await api.patch(`/orders/${orderId}/status`, { status: nextStatus });
      const updated = res.data.data;
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
      showMessage(`Order #${orderId} marked ${nextStatus}`);
    } catch (err) {
      showError(getErrorMessage(err, "Failed to update order status."));
    }
  };

  return (
    <>
      <AdminMenu />
      <ToastContainer />
      <div className="adm-page">
        <div className="adm-page-hero" style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div className="adm-page-hero__icon"><FiShoppingBag /></div>
            <div>
              <h1 className="adm-page-hero__title">Manage Orders</h1>
              <p className="adm-page-hero__sub">{orders.length} orders</p>
            </div>
          </div>

          <CustomSelect
            style={{ width: "180px" }}
            value={statusFilter}
            onChange={setStatusFilter}
            ariaLabel="Filter orders by status"
            options={[
              { value: "", label: "All Statuses" },
              { value: "pending", label: "Pending" },
              { value: "confirmed", label: "Confirmed" },
              { value: "shipped", label: "Shipped" },
              { value: "delivered", label: "Delivered" },
              { value: "cancelled", label: "Cancelled" },
            ]}
          />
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
                      <td colSpan={6} className="adm-table__empty">No orders found.</td>
                    </tr>
                  ) : (
                    orders.map((item) => (
                      <tr key={item.id} className="adm-table__row">
                        <td className="adm-table__cell">
                          <span className="adm-badge adm-badge--orange">#{item.id}</span>
                        </td>
                        <td className="adm-table__cell">
                          <div className="adm-table__stack">
                            <strong>{item.fullName}</strong>
                            <small>{item.address1}{item.address2 ? ", " + item.address2 : ""}</small>
                            <small>{item.city} - {item.pincode}</small>
                          </div>
                        </td>
                        <td className="adm-table__cell">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </td>
                        <td className="adm-table__cell">
                          <strong>₹{item.totalAmount}</strong>
                        </td>
                        <td className="adm-table__cell">
                          <CustomSelect
                            style={{ width: "145px" }}
                            value={item.status}
                            onChange={(val) => handleStatusChange(item.id, val)}
                            ariaLabel={`Status for order ${item.id}`}
                            options={[
                              { value: "pending", label: "Pending" },
                              { value: "confirmed", label: "Confirmed" },
                              { value: "shipped", label: "Shipped" },
                              { value: "delivered", label: "Delivered" },
                              { value: "cancelled", label: "Cancelled" },
                            ]}
                          />
                        </td>
                        <td className="adm-table__cell">
                          <Link to={`/admin-view-orders/${item.id}`} className="adm-btn adm-btn--ghost adm-btn--sm">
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

export default AdminOrders;
