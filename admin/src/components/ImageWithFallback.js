import React, { useState } from "react";
import { FiImage } from "react-icons/fi";

/**
 * Renders an admin thumbnail image and falls back to a clean
 * theme-matched placeholder when the remote image fails to load.
 */
export default function ImageWithFallback({ src, alt, style }) {
  const [failed, setFailed] = useState(false);

  const baseStyle = {
    width: 52,
    height: 52,
    borderRadius: "8px",
    border: "1px solid var(--border-color)",
    background: "var(--surface-2)",
    ...style,
  };

  if (failed || !src) {
    return (
      <div
        style={{
          ...baseStyle,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--clr-orange-500)",
        }}
        title="No image available"
        aria-label={alt || "No image"}
      >
        <FiImage size={20} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      style={{ ...baseStyle, objectFit: "cover" }}
      onError={() => setFailed(true)}
    />
  );
}
