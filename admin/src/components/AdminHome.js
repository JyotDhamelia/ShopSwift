import React, { useEffect, useState } from "react";
import AdminMenu from "./AdminMenu";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import IsLogedIn from "../helpers/FunctionalCookies";
import BaseAddress from "../helpers/BaseAddress";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FiGrid, FiPackage, FiUsers, FiShoppingCart,
  FiArrowRight, FiTrendingUp, FiPlus, FiShoppingBag
} from "react-icons/fi";

function AdminHome() {
  IsLogedIn();

  let [totalCategories, setTotalcategories] = useState("—");
  let [totalUsers, setTotalusers] = useState("—");
  let [totalProducts, setTotalproducts] = useState("—");
  let [totalOrders, setTotalorders] = useState("—");

  const fetchStat = (url, setter) =>
    axios({ url: BaseAddress() + url, method: "get", responseType: "json" })
      .then(r => { if (r.status === 200 && r.data[0]["error"] === "no") setter(r.data[1]["total"]); })
      .catch(() => {});

  useEffect(() => {
    fetchStat("category.php", setTotalcategories);
    fetchStat("users.php", setTotalusers);
    fetchStat("product.php", setTotalproducts);
    fetchStat("orders.php", setTotalorders);
  }, []);

  const stats = [
    { icon: <FiGrid />, num: totalCategories, label: "Categories", link: "/admin-category" },
    { icon: <FiPackage />, num: totalProducts, label: "Products", link: "/admin-products" },
    { icon: <FiUsers />, num: totalUsers, label: "Customers", link: "/admin-users" },
    { icon: <FiShoppingCart />, num: totalOrders, label: "Orders", link: "/admin-orders" },
  ];

  const quickLinks = [
    { label: "Add Category", link: "/admin-insert-category", icon: <FiGrid /> },
    { label: "Add Product", link: "/admin-insert-products", icon: <FiPackage /> },
    { label: "View Orders", link: "/admin-orders", icon: <FiShoppingCart /> },
    { label: "Manage Users", link: "/admin-users", icon: <FiUsers /> },
  ];

  return (
    <>
      <AdminMenu />
      <ToastContainer />

      <main className="adm-page">
        <div className="adm-page-hero" style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div className="adm-page-hero__icon"><FiTrendingUp /></div>
            <div>
              <h1 className="adm-page-hero__title">Store Overview</h1>
              <p className="adm-page-hero__sub">Monitor catalog, customers, and order activity at a glance</p>
            </div>
          </div>
          <Link to="/admin-insert-products" className="adm-btn adm-btn--primary">
            <FiPlus /> Add Product
          </Link>
        </div>

        {/* Stats */}
        <div className="adm-stat-grid">
          {stats.map(s => (
            <Link key={s.label} to={s.link} style={{ textDecoration: "none" }}>
              <div className="adm-stat">
                <div className="adm-stat__icon">{s.icon}</div>
                <div style={{ flex: 1 }}>
                  <div className="adm-stat__num" style={{ fontVariantNumeric: "tabular-nums" }}>{s.num}</div>
                  <div className="adm-stat__label">{s.label}</div>
                </div>
                <FiArrowRight style={{ color: "var(--text-muted)", fontSize: "1rem" }} />
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="adm-card">
          <div className="adm-card__head">
            <FiShoppingBag style={{ color: "var(--clr-orange-500)", fontSize: "1.1rem" }} />
            <span className="adm-card__title">Quick Actions</span>
          </div>
          <div className="adm-card__body">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "14px" }}>
              {quickLinks.map(q => (
                <Link
                  key={q.label}
                  to={q.link}
                  className="adm-btn adm-btn--outline"
                  style={{ justifyContent: "space-between", padding: "14px 18px" }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    {q.icon} {q.label}
                  </span>
                  <FiArrowRight />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default AdminHome;
