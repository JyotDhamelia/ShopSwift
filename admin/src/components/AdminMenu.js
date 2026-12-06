import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiHome, FiGrid, FiPackage, FiUsers,
  FiShoppingCart, FiKey, FiLogOut, FiSun, FiMoon
} from "react-icons/fi";
import BrandLogo from "./BrandLogo";

export default function AdminMenu() {
  const [theme, setTheme] = useState(() => localStorage.getItem("ss-admin-theme") || "light");
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ss-admin-theme", theme);
  }, [theme]);

  const isActive = (path) => (location.pathname === path ? " active" : "");

  const NavItems = ({ mobile = false }) => (
    <ul className="adm-nav" onClick={() => mobile && setMenuOpen(false)}>
      <li className="adm-sidebar__section">Main</li>
      <li>
        <Link className={`adm-nav__link${isActive("/admin-home")}`} to="/admin-home">
          <FiHome /> Dashboard
        </Link>
      </li>

      <li className="adm-sidebar__section">Catalog</li>
      <li>
        <Link className={`adm-nav__link${isActive("/admin-category")}`} to="/admin-category">
          <FiGrid /> Categories
        </Link>
      </li>
      <li>
        <Link className={`adm-nav__link${isActive("/admin-products")}`} to="/admin-products">
          <FiPackage /> Products
        </Link>
      </li>

      <li className="adm-sidebar__section">Sales</li>
      <li>
        <Link className={`adm-nav__link${isActive("/admin-orders")}`} to="/admin-orders">
          <FiShoppingCart /> Orders
        </Link>
      </li>
      <li>
        <Link className={`adm-nav__link${isActive("/admin-users")}`} to="/admin-users">
          <FiUsers /> Customers
        </Link>
      </li>

      <li className="adm-sidebar__section">Account</li>
      <li>
        <Link className={`adm-nav__link${isActive("/admin-change-password")}`} to="/admin-change-password">
          <FiKey /> Password
        </Link>
      </li>
      {mobile && (
        <li style={{ marginTop: 8 }}>
          <Link className="adm-nav__link adm-nav__link--logout" to="/admin-logout">
            <FiLogOut /> Logout
          </Link>
        </li>
      )}
    </ul>
  );

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="adm-sidebar" aria-label="Admin sidebar">
        <div className="adm-sidebar__head">
          <BrandLogo variant="nav" to="/admin-home" />
        </div>

        <nav className="adm-sidebar__nav">
          <NavItems />
        </nav>

        <div className="adm-sidebar__foot">
          <div className="adm-theme-row">
            <span>{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
            <button
              type="button"
              className="adm-theme-toggle"
              onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </button>
          </div>
          <Link className="adm-nav__link adm-nav__link--logout" to="/admin-logout">
            <FiLogOut /> Logout
          </Link>
        </div>
      </aside>

      {/* Mobile/Tablet Topbar */}
      <header className="adm-navbar">
        <div className="adm-navbar__wrap">
          <div className="adm-navbar__inner">
            <BrandLogo variant="nav" to="/admin-home" />

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button
                type="button"
                className="adm-theme-toggle"
                onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <FiSun /> : <FiMoon />}
              </button>
              <button
                type="button"
                className="adm-hamburger"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Toggle menu"
              >
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>

        <div className={`adm-mobile-menu${menuOpen ? " open" : ""}`}>
          <div className="adm-navbar__wrap">
            <NavItems mobile />
          </div>
        </div>
      </header>
    </>
  );
}
