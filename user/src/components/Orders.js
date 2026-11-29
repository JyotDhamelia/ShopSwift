import React, { useState, useEffect } from "react";
import Menu from "./Menu";
import Footer from "./Footer";
import {
  FiPackage, FiCalendar, FiCheckCircle, FiShoppingBag
} from "react-icons/fi";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import "../css/styles.css";

export default function Orders() {
  const [cookies] = useCookies(["user"]);
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!cookies["userid"]) { navigate("/login"); return; }
    const saved = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(saved);
  }, [cookies, navigate]);

  const fmtDate = dateStr =>
    new Date(dateStr).toLocaleDateString("en-IN", {
      year: "numeric", month: "long", day: "numeric"
    });

  const cap = str =>
    str ? str.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ") : str;

  return (
    <>
      <Menu />

      {/* Page hero */}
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

      <main className="ss-bg-body section-pad">
        <div className="container">
          {orders.length === 0 ? (
            <div className="ss-empty">
              <div className="ss-empty__icon"><FiShoppingBag /></div>
              <h3>No orders yet</h3>
              <p>Start shopping and your orders will appear here!</p>
              <a href="/" className="ss-btn ss-btn--primary" style={{ marginTop: "8px" }}>
                Start Shopping
              </a>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {orders.map((order, idx) => (
                <div key={idx} className="ss-order-card fade-up">
                  {/* Header */}
                  <div className="ss-order-card__head">
                    <div>
                      <div className="ss-order-card__id">Order #{order.id}</div>
                      <div className="ss-order-card__meta">
                        <span className="ss-order-card__date">
                          <FiCalendar /> {fmtDate(order.date)}
                        </span>
                        <span className="ss-order-card__status">
                          <FiCheckCircle /> Completed
                        </span>
                      </div>
                    </div>
                    <div className="ss-order-card__total-wrap">
                      <span className="ss-order-card__total-label">Total</span>
                      <span className="ss-order-card__total-amt">₹{order.total}</span>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="ss-order-card__body">
                    {order.items.map((item, i) => (
                      <div key={i} className="ss-order-item">
                        <div>
                          <div className="ss-order-item__name">{cap(item.title)}</div>
                          <div className="ss-order-item__qty">Qty: {item.quantity}</div>
                        </div>
                        <span className="ss-order-item__price">₹{item.price}</span>
                      </div>
                    ))}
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
