import { Link } from "react-router-dom";
import { FiHome, FiArrowLeft } from "react-icons/fi";
import "../css/styles.css";

export default function ErrorPage() {
  return (
    <div className="ss-error-wrap">
      <div className="ss-error-card fade-up">
        <div className="ss-error-num">404</div>
        <h1 className="ss-error-title">Page Not Found</h1>
        <p className="ss-error-msg">
          Oops! The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => window.history.back()}
            className="ss-btn ss-btn--outline"
          >
            <FiArrowLeft /> Go Back
          </button>
          <Link to="/" className="ss-btn ss-btn--primary">
            <FiHome /> Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
