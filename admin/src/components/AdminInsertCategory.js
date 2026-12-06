import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import api, { getErrorMessage } from "../services/api";
import IsLogedIn from "../helpers/FunctionalCookies";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiPlusCircle, FiGrid, FiImage, FiToggleLeft } from "react-icons/fi";
import FileUploadField from "./FileUploadField";

export default function AdminInsertCategory() {
  IsLogedIn();

  const [title, setTitle] = useState("");
  const [photo, setPhoto] = useState(null);
  const [isLive, setisLive] = useState("true");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const InsertCategory = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("isLive", isLive);
      if (photo) formData.append("image", photo);

      const res = await api.post("/categories", formData);
      showMessage(res.data.message || "Category added!");
      setTimeout(() => navigate("/admin-category"), 600);
    } catch (err) {
      showError(getErrorMessage(err, "Could not insert category."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <AdminMenu />
      <ToastContainer />
      <div className="adm-page">
        <div className="adm-page-hero">
          <div className="adm-page-hero__icon"><FiPlusCircle /></div>
          <div>
            <h1 className="adm-page-hero__title">Add New Category</h1>
            <p className="adm-page-hero__sub">Create a new product category for the store</p>
          </div>
        </div>

        <div className="adm-card adm-form-card adm-form-card--narrow">
          <div className="adm-card__head">
            <h2 className="adm-card__title"><FiGrid /> Category Details</h2>
          </div>
          <div className="adm-card__body">
            <form encType="multipart/form-data" onSubmit={InsertCategory}>
              <div className="adm-form-group">
                <label className="adm-form-label" htmlFor="cat-title"><FiGrid /> Category Title</label>
                <input
                  id="cat-title"
                  type="text"
                  className="adm-form-input"
                  placeholder="e.g. Electronics"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="adm-form-grid">
                <div className="adm-form-group">
                  <label className="adm-form-label" htmlFor="cat-photo"><FiImage /> Category Photo</label>
                  <FileUploadField
                    id="cat-photo"
                    file={photo}
                    onChange={setPhoto}
                    required
                  />
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label"><FiToggleLeft /> Visibility</label>
                  <div className="adm-radio-group">
                    <label className="adm-radio-label">
                      <input
                        type="radio"
                        name="status"
                        checked={isLive === "true"}
                        onChange={() => setisLive("true")}
                      />
                      <span>Live (Visible)</span>
                    </label>
                    <label className="adm-radio-label">
                      <input
                        type="radio"
                        name="status"
                        checked={isLive === "false"}
                        onChange={() => setisLive("false")}
                      />
                      <span>Hidden</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="adm-form-actions">
                <button type="submit" disabled={submitting} className="adm-btn adm-btn--primary">
                  <FiPlusCircle /> {submitting ? "Adding..." : "Add Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
