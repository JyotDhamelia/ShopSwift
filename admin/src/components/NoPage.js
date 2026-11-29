import React from "react";
import { Link } from "react-router-dom";
import { FiAlertTriangle, FiHome } from "react-icons/fi";

function NoPage() {
  return (
    <div className="adm-error-wrap">
      <div className="adm-error-icon"><FiAlertTriangle /></div>
      <h1 className="adm-error-code">404</h1>
      <h2 className="adm-error-title">Page Not Found</h2>
      <p className="adm-error-sub">
        The admin page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/admin-home" className="adm-btn adm-btn--primary">
        <FiHome /> Back to Dashboard
      </Link>
    </div>
  );
}

export default NoPage;
