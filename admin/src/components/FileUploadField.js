import React, { useRef, useState } from "react";
import { FiUploadCloud, FiFile } from "react-icons/fi";

export default function FileUploadField({
  id,
  file,
  onChange,
  required = false,
  accept = "image/*",
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (files) => {
    if (files && files[0]) onChange(files[0]);
  };

  return (
    <div
      className={`adm-upload${dragging ? " dragging" : ""}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
      }}
    >
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        required={required && !file}
        style={{ display: "none" }}
        onChange={(e) => handleFiles(e.target.files)}
      />
      <div className="adm-upload__icon">
        {file ? <FiFile size={18} /> : <FiUploadCloud size={18} />}
      </div>
      <div className="adm-upload__text">
        <strong>{file ? file.name : "Click or drag image to upload"}</strong>
        <span>{file ? `${(file.size / 1024).toFixed(1)} KB` : "PNG, JPG, WEBP up to 5 MB"}</span>
      </div>
    </div>
  );
}
