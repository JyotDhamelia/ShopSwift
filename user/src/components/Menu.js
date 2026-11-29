import { useState, useEffect } from "react";
import { useCookies } from "react-cookie";
import { Link } from "react-router-dom";
import {
  FiHome, FiShoppingCart, FiHeart, FiLogOut,
  FiUserPlus, FiLogIn, FiPackage,
  FiSun, FiMoon
} from "react-icons/fi";
import BrandLogo from "./BrandLogo";
import "../css/navbar.css";

export default function Menu() {
  const [cookies] = useCookies(["user"]);
  const isLoggedIn = cookies["userid"] !== undefined;

  /* ── Theme ── */
  const [theme, setTheme] = useState(() => localStorage.getItem("ss-theme") || "light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ss-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => setTheme(t => (t === "light" ? "dark" : "light"));

  const NavLinks = ({ mobile = false }) => (
    <ul className="ss-nav" onClick={() => mobile && setMenuOpen(false)}>
      <li>
        <Link className="ss-nav__link" to="/">
          <FiHome /> <span>Home</span>
        </Link>
      </li>
      <li>
        <Link className="ss-nav__link" to="/products">
          <FiPackage /> <span>Products</span>
        </Link>
      </li>
      {isLoggedIn ? (
        <>
          <li>
            <Link className="ss-nav__link" to="/cart">
              <FiShoppingCart /> <span>Cart</span>
            </Link>
          </li>
          <li>
            <Link className="ss-nav__link" to="/wishlist">
              <FiHeart /> <span>Wishlist</span>
            </Link>
          </li>
          <li>
            <Link className="ss-nav__link" to="/orders">
              <FiPackage /> <span>Orders</span>
            </Link>
          </li>
          <li>
            <Link className="ss-nav__link ss-nav__link--ghost" to="/logout">
              <FiLogOut /> <span>Logout</span>
            </Link>
          </li>
        </>
      ) : (
        <>
          <li>
            <Link className="ss-nav__link ss-nav__link--ghost" to="/register">
              <FiUserPlus /> <span>Register</span>
            </Link>
          </li>
          <li>
            <Link className="ss-nav__link ss-nav__link--auth" to="/login">
              <FiLogIn /> <span>Login</span>
            </Link>
          </li>
        </>
      )}
    </ul>
  );

  return (
    <nav className={`ss-navbar${scrolled ? " scrolled" : ""}`} style={{ position: "sticky" }}>
      <div className="container">
        <div className="ss-navbar__inner">
          {/* Brand */}
          <BrandLogo variant="nav" to="/" />

          {/* Desktop nav */}
          <div className="ss-nav-desktop">
            <NavLinks />
          </div>

          {/* Right controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              className="ss-theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </button>

            {/* Hamburger */}
            <button
              className={`ss-hamburger${menuOpen ? " open" : ""}`}
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
            >
              <span className="ss-hamburger__line" />
              <span className="ss-hamburger__line" />
              <span className="ss-hamburger__line" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`ss-mobile-menu${menuOpen ? " open" : ""}`}>
        <div className="container">
          <NavLinks mobile />
        </div>
      </div>
    </nav>
  );
}
