import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import AdminMenu from "./AdminMenu";
import api, { getErrorMessage } from "../services/api";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import IsLogedIn from "../helpers/FunctionalCookies";
import { FiEdit, FiGrid, FiImage, FiToggleLeft, FiSave } from "react-icons/fi";
import ImageWithFallback from "./ImageWithFallback";
import FileUploadField from "./FileUploadField";

function AdminEditCategory() {
  IsLogedIn();

  const { categoryid } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [photo, setPhoto] = useState(null);
  const [oldPhoto, setOldPhoto] = useState("");
  const [isLive, setIsLive] = useState("true");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get(`/categories/${categoryid}`)
      .then((res) => {
        const cat = res.data.data;
        if (cat) {
          setTitle(cat.title || "");
          setOldPhoto(cat.imageUrl || "");
          setIsLive(cat.isLive ? "true" : "false");
        }
      })
      .catch((err) => showError(getErrorMessage(err, "Failed to load category.")));
  }, [categoryid]);

  const UpdateCategory = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("isLive", isLive);
      if (photo) formData.append("image", photo);

      const res = await api.patch(`/categories/${categoryid}`, formData);
      showMessage(res.data.message || "Category updated!");
      setTimeout(() => navigate("/admin-category"), 600);
    } catch (err) {
      showError(getErrorMessage(err, "Could not update category."));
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
          <div className="adm-page-hero__icon"><FiEdit /></div>
          <div>
            <h1 className="adm-page-hero__title">Edit Category</h1>
            <p className="adm-page-hero__sub">Update the category details below</p>
          </div>
        </div>

        <div className="adm-card adm-form-card adm-form-card--narrow">
          <div className="adm-card__head">
            <h2 className="adm-card__title"><FiGrid /> Category Details</h2>
          </div>
          <div className="adm-card__body">
            <form encType="multipart/form-data" onSubmit={UpdateCategory}>
              <div className="adm-form-group">
                <label className="adm-form-label" htmlFor="edit-cat-title"><FiGrid /> Category Title</label>
                <input
                  id="edit-cat-title"
                  type="text"
                  className="adm-form-input"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="adm-form-grid">
                <div className="adm-form-group">
                  <label className="adm-form-label" htmlFor="edit-cat-photo"><FiImage /> Replace Photo</label>
                  <FileUploadField
                    id="edit-cat-photo"
                    file={photo}
                    onChange={setPhoto}
                  />
                  {oldPhoto && (
                    <div className="adm-form-preview">
                      <p className="adm-form-label">Current Photo</p>
                      <ImageWithFallback
                        src={oldPhoto}
                        alt="current category"
                        style={{ width: 120, height: 120 }}
                      />
                    </div>
                  )}
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label"><FiToggleLeft /> Visibility</label>
                  <div className="adm-radio-group">
                    <label className="adm-radio-label">
                      <input
                        type="radio"
                        name="status"
                        checked={isLive === "true"}
                        onChange={() => setIsLive("true")}
                      />
                      <span>Live (Visible)</span>
                    </label>
                    <label className="adm-radio-label">
                      <input
                        type="radio"
                        name="status"
                        checked={isLive === "false"}
                        onChange={() => setIsLive("false")}
                      />
                      <span>Hidden</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="adm-form-actions">
                <button type="submit" disabled={submitting} className="adm-btn adm-btn--primary">
                  <FiSave /> {submitting ? "Saving..." : "Save Changes"}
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

export default AdminEditCategory;
