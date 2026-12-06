import Menu from "./Menu";
import Footer from "./Footer";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import { isAuthenticated } from "../helpers/authStorage";
import { toast } from "../helpers/toastHelper";
import { FiPackage, FiShoppingBag, FiCalendar } from "react-icons/fi";
import "../css/styles.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }
    api.get("/orders/my")
      .then((res) => setOrders(res.data.data || []))
      .catch((err) => toast.error(getErrorMessage(err, "Failed to load orders.")))
      .finally(() => setLoading(false));
  }, [navigate]);

  return (
    <>
      <Menu />

      <div className="ss-page-hero">
        <div className="container">
          <div className="ss-page-hero__inner">
            <div className="ss-page-hero__icon"><FiPackage /></div>
            <div>
              <h1 className="ss-page-hero__title">My Orders</h1>
              <p className="ss-page-hero__sub">Track and manage all your orders</p>
            </div>
          </div>
        </div>
      </div>

      <main className="section-pad ss-bg-body">
        <div className="container">
          {loading ? (
            <div className="skeleton" style={{ height: 220 }} />
          ) : orders.length === 0 ? (
            <div className="ss-empty">
              <div className="ss-empty__icon"><FiPackage /></div>
              <h3>No orders yet</h3>
              <p>Start shopping and your orders will appear here!</p>
              <Link to="/products" className="ss-btn ss-btn--primary">
                <FiShoppingBag /> Browse Products
              </Link>
            </div>
          ) : (
            <div className="d-flex flex-column gap-4">
              {orders.map((order) => (
                <div key={order.id} className="ss-order-card fade-up">
                  <div className="ss-order-card__head">
                    <div>
                      <div className="ss-order-card__id">Order #{order.id}</div>
                      <div className="ss-order-card__date">
                        <FiCalendar size={12} style={{ marginRight: "5px" }} />
                        {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <span className="ss-order-card__status" style={{ textTransform: "capitalize" }}>
                      {order.status}
                    </span>
                  </div>

                  <div className="ss-order-card__body">
                    <div className="ss-order-card__items">
                      {(order.items || []).map((item) => (
                        <div key={item.id} className="ss-order-card__item">
                          <span>{item.titleSnapshot} × {item.quantity}</span>
                          <span>₹{item.priceSnapshot * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: 10 }}>
                      Delivering to: {order.fullName}, {order.address1}, {order.city} - {order.pincode}
                    </div>
                    <div className="ss-order-card__total">
                      <span>Total Paid ({order.paymentMethod?.toUpperCase()})</span>
                      <span>₹{order.totalAmount}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
