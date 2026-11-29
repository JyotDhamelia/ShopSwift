import React from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiMail, FiPhone, FiMapPin, FiInstagram, FiTwitter, FiFacebook } from "react-icons/fi";
import BrandLogo from "./BrandLogo";
import "../css/footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ss-footer">
      <div className="container">
        <div className="ss-footer__grid">
          {/* Brand column */}
          <div className="ss-footer__brand">
            <BrandLogo variant="footer" to="/" />
            <p className="ss-footer__tagline">
              Your one-stop destination for the best products at unbeatable prices. Shop smart, shop swift.
            </p>
            <div className="ss-footer__social">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="ss-footer__social-btn" aria-label="Instagram"><FiInstagram /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="ss-footer__social-btn" aria-label="Twitter"><FiTwitter /></a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="ss-footer__social-btn" aria-label="Facebook"><FiFacebook /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="ss-footer__col-title">Shop</h4>
            <ul className="ss-footer__links">
              <li><Link to="/" className="ss-footer__link">Home</Link></li>
              <li><Link to="/products" className="ss-footer__link">All Products</Link></li>
              <li><Link to="/cart" className="ss-footer__link">My Cart</Link></li>
              <li><Link to="/wishlist" className="ss-footer__link">Wishlist</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="ss-footer__col-title">Account</h4>
            <ul className="ss-footer__links">
              <li><Link to="/login" className="ss-footer__link">Login</Link></li>
              <li><Link to="/register" className="ss-footer__link">Register</Link></li>
              <li><Link to="/orders" className="ss-footer__link">My Orders</Link></li>
              <li><Link to="/forgot-password" className="ss-footer__link">Reset Password</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="ss-footer__col-title">Contact</h4>
            <ul className="ss-footer__links">
              <li>
                <a href="mailto:support@shopswift.com" className="ss-footer__link" style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                  <FiMail size={13} /> support@shopswift.com
                </a>
              </li>
              <li>
                <span className="ss-footer__link" style={{ display: "flex", alignItems: "center", gap: "7px", cursor: "default" }}>
                  <FiPhone size={13} /> +91 98765 43210
                </span>
              </li>
              <li>
                <span className="ss-footer__link" style={{ display: "flex", alignItems: "center", gap: "7px", cursor: "default" }}>
                  <FiMapPin size={13} /> India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="ss-footer__bottom">
          <p className="ss-footer__copy">
            © {year} <span>ShopSwift</span>. All rights reserved.
          </p>
          <p className="ss-footer__heart">
            Crafted with <FiHeart size={12} /> by Jyot Dhamelia
          </p>
        </div>
      </div>
    </footer>
  );
}
