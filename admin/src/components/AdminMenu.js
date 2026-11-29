import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiHome, FiGrid, FiPackage, FiUsers,
  FiShoppingCart, FiKey, FiLogOut, FiSun, FiMoon
} from "react-icons/fi";
import BrandLogo from "./BrandLogo";

export default function AdminMenu() {
  const [theme, setTheme] = useState(() => localStorage.getItem("ss-admin-theme") || "light");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ss-admin-theme", theme);
  }, [theme]);

  const NavLinks = ({ mobile = false }) => (
    <ul className="adm-nav" onClick={() => mobile && setMenuOpen(false)}>
      <li><Link className="adm-nav__link" to="/admin-home"><FiHome />Home</Link></li>
      <li><Link className="adm-nav__link" to="/admin-category"><FiGrid />Categories</Link></li>
      <li><Link className="adm-nav__link" to="/admin-products"><FiPackage />Products</Link></li>
      <li><Link className="adm-nav__link" to="/admin-users"><FiUsers />Customers</Link></li>
      <li><Link className="adm-nav__link" to="/admin-orders"><FiShoppingCart />Orders</Link></li>
      <li><Link className="adm-nav__link" to="/admin-change-password"><FiKey />Password</Link></li>
      <li><Link className="adm-nav__link adm-nav__link--logout" to="/admin-logout"><FiLogOut />Logout</Link></li>
    </ul>
  );

  return (
    <header className="adm-navbar">
      <div className="adm-navbar__wrap">
        <div className="adm-navbar__inner">
          {/* Brand */}
          <BrandLogo variant="nav" to="/admin-home" />

          {/* Desktop nav */}
          <div className="adm-nav-desktop">
            <NavLinks />
          </div>

          {/* Controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              className="adm-theme-toggle"
              onClick={() => setTheme(t => t === "light" ? "dark" : "light")}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </button>
            <button
              className="adm-hamburger"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`adm-mobile-menu${menuOpen ? " open" : ""}`}>
        <div className="adm-navbar__wrap">
          <NavLinks mobile />
        </div>
      </div>
    </header>
  );
}
