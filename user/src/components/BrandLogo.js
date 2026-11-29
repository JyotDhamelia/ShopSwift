import React from "react";
import { Link } from "react-router-dom";
import { FiShoppingBag } from "react-icons/fi";

/**
 * Reusable ShopSwift brand logo for navbar and footer.
 */
export default function BrandLogo({ variant = "nav", to = "/" }) {
  if (variant === "footer") {
    return (
      <Link to={to} className="ss-footer__logo">
        <div className="ss-footer__logo-icon">
          <FiShoppingBag />
        </div>
        <span className="ss-footer__logo-name">ShopSwift</span>
      </Link>
    );
  }

  return (
    <Link className="ss-brand" to={to}>
      <div className="ss-brand__icon">
        <FiShoppingBag />
      </div>
      <span className="ss-brand__name">ShopSwift</span>
    </Link>
  );
}
