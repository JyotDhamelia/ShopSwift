import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import api, { getErrorMessage } from "../services/api";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import IsLogedIn from "../helpers/FunctionalCookies";
import { FiShoppingBag, FiUser, FiMapPin, FiCalendar, FiDollarSign, FiCheckCircle, FiArrowLeft, FiPackage } from "react-icons/fi";
import CustomSelect from "./CustomSelect";

function AdminViewOrderDetails() {
  IsLogedIn();

  const { orderid } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    api.get(`/orders/${orderid}`)
      .then((res) => setOrder(res.data.data))
      .catch((err) => showError(getErrorMessage(err, "Error fetching order.")));
  }, [orderid]);

  const statusColor = (status) => {
    if (!status) return "adm-badge--gray";
    const s = status.toLowerCase();
    if (s.includes("deliver")) return "adm-badge--green";
    if (s.includes("cancel")) return "adm-badge--red";
    if (s.includes("ship")) return "adm-badge--blue";
    return "adm-badge--orange";
  };

  const handleStatusChange = async (nextStatus) => {
    try {
      const res = await api.patch(`/orders/${orderid}/status`, { status: nextStatus });
      setOrder(res.data.data);
      showMessage(`Status updated to ${nextStatus}`);
    } catch (err) {
      showError(getErrorMessage(err));
    }
  };

  return (
    <>
      <AdminMenu />
      <ToastContainer />
      <div className="adm-page">
        <div className="adm-page-hero">
          <div className="adm-page-hero__icon"><FiShoppingBag /></div>
          <div>
            <h1 className="adm-page-hero__title">Order Details</h1>
            <p className="adm-page-hero__sub">Full information for order #{orderid}</p>
          </div>
        </div>

        {order && (
          <>
            <div className="adm-detail-grid">
              <div className="adm-card">
                <div className="adm-card__head">
                  <h2 className="adm-card__title"><FiUser /> Customer & Shipping</h2>
                </div>
                <div className="adm-card__body">
                  <div className="adm-detail-row">
                    <span className="adm-detail-label">Recipient</span>
                    <span className="adm-detail-value">{order.fullName}</span>
                  </div>
                  <div className="adm-detail-row">
                    <span className="adm-detail-label">Account Email</span>
                    <span className="adm-detail-value">{order.user?.email || "—"}</span>
                  </div>
                  <div className="adm-detail-row">
                    <span className="adm-detail-label"><FiMapPin /> Address</span>
                    <span className="adm-detail-value">
                      {order.address1}{order.address2 ? ", " + order.address2 : ""}<br />
                      {order.city} - {order.pincode}
                    </span>
                  </div>
                </div>
              </div>

              <div className="adm-card">
                <div className="adm-card__head">
                  <h2 className="adm-card__title"><FiPackage /> Order Summary</h2>
                </div>
                <div className="adm-card__body">
                  <div className="adm-detail-row">
                    <span className="adm-detail-label">Order ID</span>
                    <span className="adm-detail-value">
                      <span className="adm-badge adm-badge--orange">#{order.id}</span>
                    </span>
                  </div>
                  <div className="adm-detail-row">
                    <span className="adm-detail-label"><FiCalendar /> Order Date</span>
                    <span className="adm-detail-value">{new Date(order.createdAt).toLocaleString()}</span>
                  </div>
                  <div className="adm-detail-row">
                    <span className="adm-detail-label"><FiCheckCircle /> Status</span>
                    <span className="adm-detail-value" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span className={`adm-badge ${statusColor(order.status)}`} style={{ textTransform: "capitalize" }}>
                        {order.status}
                      </span>
                      <CustomSelect
                        style={{ width: "145px" }}
                        value={order.status}
                        onChange={handleStatusChange}
                        ariaLabel="Order status"
                        options={[
                          { value: "pending", label: "Pending" },
                          { value: "confirmed", label: "Confirmed" },
                          { value: "shipped", label: "Shipped" },
                          { value: "delivered", label: "Delivered" },
                          { value: "cancelled", label: "Cancelled" },
                        ]}
                      />
                    </span>
                  </div>
                  <div className="adm-detail-row">
                    <span className="adm-detail-label"><FiDollarSign /> Total Amount</span>
                    <span className="adm-detail-value adm-detail-value--price">₹{order.totalAmount}</span>
                  </div>
                </div>
              </div>
            </div>

            {order.items && order.items.length > 0 && (
              <div className="adm-card" style={{ marginTop: "24px" }}>
                <div className="adm-card__head">
                  <h2 className="adm-card__title"><FiPackage /> Ordered Items ({order.items.length})</h2>
                </div>
                <div className="adm-card__body" style={{ padding: 0 }}>
                  <div className="adm-table-wrap">
                    <table className="adm-table">
                      <thead>
                        <tr>
                          <th className="adm-table__head">Product</th>
                          <th className="adm-table__head">Unit Price</th>
                          <th className="adm-table__head">Quantity</th>
                          <th className="adm-table__head">Subtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {order.items.map((item) => (
                          <tr key={item.id} className="adm-table__row">
                            <td className="adm-table__cell" style={{ fontWeight: 600 }}>{item.titleSnapshot}</td>
                            <td className="adm-table__cell">₹{item.priceSnapshot}</td>
                            <td className="adm-table__cell">{item.quantity}</td>
                            <td className="adm-table__cell" style={{ fontWeight: 700, color: "var(--clr-orange-500)" }}>
                              ₹{item.priceSnapshot * item.quantity}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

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
