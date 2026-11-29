import React, { useState } from "react";
import { FiImage } from "react-icons/fi";

/**
 * Renders a product or category image and falls back to a clean,
 * theme-matched placeholder card if the remote asset fails to load.
 */
export default function ImageWithFallback({ src, alt, className = "", style }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={className}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "6px",
          background: "var(--bg-surface)",
          color: "var(--clr-orange-500)",
          width: "100%",
          height: "100%",
          ...style,
        }}
        role="img"
        aria-label={alt || "No image available"}
      >
        <FiImage size={24} />
        <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "var(--text-muted)" }}>
          No Image
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={() => setFailed(true)}
    />
  );
}
