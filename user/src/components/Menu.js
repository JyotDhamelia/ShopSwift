import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiHome, FiShoppingCart, FiHeart, FiLogOut,
  FiUserPlus, FiLogIn, FiPackage, FiSearch,
  FiSun, FiMoon
} from "react-icons/fi";
import BrandLogo from "./BrandLogo";
import { isAuthenticated } from "../helpers/authStorage";
import "../css/navbar.css";

export default function Menu() {
  const isLoggedIn = isAuthenticated();
  const location = useLocation();
  const navigate = useNavigate();

  const [theme, setTheme] = useState(() => localStorage.getItem("ss-theme") || "light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navSearch, setNavSearch] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ss-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const q = navSearch.trim();
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : "/products");
    setMenuOpen(false);
  };

  const isActive = (path) => (location.pathname === path ? " active" : "");

  const NavLinks = ({ mobile = false }) => (
    <ul className="ss-nav" onClick={() => mobile && setMenuOpen(false)}>
      <li>
        <Link className={`ss-nav__link${isActive("/")}`} to="/">
          <FiHome /><span>Home</span>
        </Link>
      </li>
      <li>
        <Link className={`ss-nav__link${isActive("/products")}`} to="/products">
          <FiPackage /><span>Shop</span>
        </Link>
      </li>
      {isLoggedIn ? (
        <>
          <li>
            <Link className={`ss-nav__link${isActive("/wishlist")}`} to="/wishlist">
              <FiHeart /><span>Wishlist</span>
            </Link>
          </li>
          <li>
            <Link className={`ss-nav__link${isActive("/cart")}`} to="/cart">
              <FiShoppingCart /><span>Cart</span>
            </Link>
          </li>
          <li>
            <Link className={`ss-nav__link${isActive("/orders")}`} to="/orders">
              <FiPackage /><span>Orders</span>
            </Link>
          </li>
          <li>
            <Link className="ss-nav__link ss-nav__link--outline" to="/logout">
              <FiLogOut /><span>Logout</span>
            </Link>
          </li>
        </>
      ) : (
        <>
          <li>
            <Link className="ss-nav__link ss-nav__link--outline" to="/register">
              <FiUserPlus /><span>Register</span>
            </Link>
          </li>
          <li>
            <Link className="ss-nav__link ss-nav__link--cta" to="/login">
              <FiLogIn /><span>Sign In</span>
            </Link>
          </li>
        </>
      )}
    </ul>
  );

  return (
    <nav className={`ss-navbar${scrolled ? " scrolled" : ""}`}>
      <div className="container">
        <div className="ss-navbar__inner">
          <BrandLogo variant="nav" to="/" />

          <form className="ss-nav-search" onSubmit={handleQuickSearch}>
            <FiSearch />
            <input
              type="text"
              placeholder="Search products..."
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              aria-label="Search products"
            />
          </form>

          <div className="ss-nav-desktop">
            <NavLinks />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              type="button"
              className="ss-theme-toggle"
              onClick={toggleTheme}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </button>

            <button
              type="button"
              className={`ss-hamburger${menuOpen ? " open" : ""}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="ss-mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="container">
              <form className="ss-filter-search mb-3" onSubmit={handleQuickSearch}>
                <FiSearch />
                <input
                  type="text"
                  className="ss-form-input"
                  placeholder="Search products..."
                  value={navSearch}
                  onChange={(e) => setNavSearch(e.target.value)}
                />
              </form>
              <NavLinks mobile />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
