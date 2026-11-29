import React from "react";
import { Link } from "react-router-dom";
import { FiShoppingBag } from "react-icons/fi";

/**
 * Reusable ShopSwift Admin brand logo for navbar and auth screens.
 */
export default function BrandLogo({ variant = "nav", to = "/admin-home" }) {
  if (variant === "auth") {
    return (
      <div className="adm-auth-logo">
        <div className="adm-auth-logo__icon">
          <FiShoppingBag />
        </div>
        <span className="adm-auth-logo__name">ShopSwift</span>
        <span className="adm-brand__badge">Admin</span>
      </div>
    );
  }

  return (
    <Link to={to} className="adm-brand">
      <div className="adm-brand__icon">
        <FiShoppingBag />
      </div>
      <span className="adm-brand__name">ShopSwift</span>
      <span className="adm-brand__badge">Admin</span>
    </Link>
  );
}
