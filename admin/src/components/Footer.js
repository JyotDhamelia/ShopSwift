import React from "react";
import { FiHeart } from "react-icons/fi";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="adm-footer">
      <div className="adm-navbar__wrap adm-footer__inner">
        <p className="adm-footer__copy">
          © {year} <strong>ShopSwift</strong> Admin. All rights reserved.
        </p>
        <p className="adm-footer__heart">
          Made with <FiHeart size={12} /> by Jyot Dhamelia
        </p>
      </div>
    </footer>
  );
}
