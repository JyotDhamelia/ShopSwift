import React, { useEffect, useState } from "react";
import AdminMenu from "./AdminMenu";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import IsLogedIn from "../helpers/FunctionalCookies";
import api from "../services/api";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell
} from "recharts";
import {
  FiGrid, FiPackage, FiUsers, FiShoppingCart,
  FiArrowRight, FiTrendingUp, FiPlus, FiShoppingBag, FiDollarSign, FiAlertCircle
} from "react-icons/fi";

const STATUS_COLORS = {
  pending: "#fb923c",
  confirmed: "#f97316",
  shipped: "#3b82f6",
  delivered: "#22c55e",
  cancelled: "#ef4444",
};

function AdminHome() {
  IsLogedIn();

  const [statsData, setStatsData] = useState({
    categories: "—",
    products: "—",
    customers: "—",
    orders: "—",
    revenue: 0,
    lowStock: [],
  });
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get("/admin/stats").catch(() => null),
      api.get("/orders").catch(() => null),
      api.get("/products", { params: { limit: 8 } }).catch(() => null),
    ]).then(([statsRes, ordersRes, prodRes]) => {
      if (statsRes?.data?.data) setStatsData(statsRes.data.data);
      if (ordersRes?.data?.data) setOrders(ordersRes.data.data);
      if (prodRes?.data?.data) setProducts(prodRes.data.data);
    });
  }, []);

  const stats = [
    { icon: <FiDollarSign />, num: `₹${statsData.revenue}`, label: "Total Revenue", link: "/admin-orders" },
    { icon: <FiShoppingCart />, num: statsData.orders, label: "Orders", link: "/admin-orders" },
    { icon: <FiPackage />, num: statsData.products, label: "Products", link: "/admin-products" },
    { icon: <FiUsers />, num: statsData.customers, label: "Customers", link: "/admin-users" },
    { icon: <FiGrid />, num: statsData.categories, label: "Categories", link: "/admin-category" },
  ];

  const quickLinks = [
    { label: "Add Category", link: "/admin-insert-category", icon: <FiGrid /> },
    { label: "Add Product", link: "/admin-insert-products", icon: <FiPackage /> },
    { label: "View Orders", link: "/admin-orders", icon: <FiShoppingCart /> },
    { label: "Manage Users", link: "/admin-users", icon: <FiUsers /> },
  ];

  const stockChartData = products.slice(0, 6).map((p) => ({
    name: p.title.length > 14 ? p.title.slice(0, 14) + "…" : p.title,
    stock: p.stock,
  }));

  const statusCounts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});
  const orderStatusData = Object.entries(statusCounts).map(([name, value]) => ({
    name,
    value,
    color: STATUS_COLORS[name] || "#f97316",
  }));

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
              <p className="adm-page-hero__sub">Live analytics across revenue, inventory, and orders</p>
            </div>
          </div>
          <Link to="/admin-insert-products" className="adm-btn adm-btn--primary">
            <FiPlus /> Add Product
          </Link>
        </div>

        {/* KPI Cards */}
        <div className="adm-stat-grid">
          {stats.map((s, idx) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
            >
              <Link to={s.link} style={{ textDecoration: "none" }}>
                <div className="adm-stat">
                  <div className="adm-stat__icon">{s.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div className="adm-stat__num" style={{ fontVariantNumeric: "tabular-nums" }}>{s.num}</div>
                    <div className="adm-stat__label">{s.label}</div>
                  </div>
                  <FiArrowRight style={{ color: "var(--text-muted)", fontSize: "1rem" }} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="adm-charts-grid">
          <div className="adm-card">
            <div className="adm-card__head">
              <FiPackage style={{ color: "var(--clr-orange-500)", fontSize: "1.1rem" }} />
              <span className="adm-card__title">Inventory Stock Levels</span>
            </div>
            <div className="adm-card__body" style={{ height: 260 }}>
              {stockChartData.length === 0 ? (
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>No product data yet.</p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stockChartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.16)" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--text-secondary)" }} />
                    <YAxis tick={{ fontSize: 11, fill: "var(--text-secondary)" }} />
                    <Tooltip
                      contentStyle={{
                        background: "var(--bg-card)",
                        border: "1px solid var(--border-color)",
                        borderRadius: "10px",
                        color: "var(--text-primary)",
                      }}
                    />
                    <Bar dataKey="stock" fill="#f97316" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="adm-card">
            <div className="adm-card__head">
              <FiShoppingCart style={{ color: "var(--clr-orange-500)", fontSize: "1.1rem" }} />
              <span className="adm-card__title">Orders by Status</span>
            </div>
            <div className="adm-card__body" style={{ height: 260, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              {orderStatusData.length === 0 ? (
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", textAlign: "center" }}>No orders yet.</p>
              ) : (
                <>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie
                        data={orderStatusData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={45}
                        outerRadius={72}
                        paddingAngle={4}
                      >
                        {orderStatusData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
                    {orderStatusData.map((d) => (
                      <span key={d.name} style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: "0.78rem", textTransform: "capitalize", color: "var(--text-secondary)" }}>
                        <span style={{ width: 9, height: 9, borderRadius: "50%", background: d.color }} />
                        {d.name} ({d.value})
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="adm-card" style={{ marginBottom: "24px" }}>
          <div className="adm-card__head">
            <FiShoppingBag style={{ color: "var(--clr-orange-500)", fontSize: "1.1rem" }} />
            <span className="adm-card__title">Quick Actions</span>
          </div>
          <div className="adm-card__body">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "14px" }}>
              {quickLinks.map((q) => (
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

        {/* Low Stock Alerts */}
        {statsData.lowStock && statsData.lowStock.length > 0 && (
          <div className="adm-card">
            <div className="adm-card__head">
              <FiAlertCircle style={{ color: "var(--clr-orange-500)", fontSize: "1.1rem" }} />
              <span className="adm-card__title">Low Stock Alerts</span>
            </div>
            <div className="adm-card__body" style={{ padding: 0 }}>
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th className="adm-table__head">Product</th>
                      <th className="adm-table__head">Price</th>
                      <th className="adm-table__head">Remaining Stock</th>
                      <th className="adm-table__head">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {statsData.lowStock.map((p) => (
                      <tr key={p.id} className="adm-table__row">
                        <td className="adm-table__cell" style={{ fontWeight: 600 }}>{p.title}</td>
                        <td className="adm-table__cell">₹{p.price}</td>
                        <td className="adm-table__cell">
                          <span className="adm-badge adm-badge--red">{p.stock} left</span>
                        </td>
                        <td className="adm-table__cell">
                          <Link to={`/admin-edit-products/${p.id}`} className="adm-btn adm-btn--outline adm-btn--sm">
                            Restock
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default AdminHome;
