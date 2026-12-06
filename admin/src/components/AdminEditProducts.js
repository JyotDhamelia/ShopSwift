import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import AdminMenu from "./AdminMenu";
import api, { getErrorMessage } from "../services/api";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import IsLogedIn from "../helpers/FunctionalCookies";
import { FiEdit, FiPackage, FiTag, FiLayers, FiDollarSign, FiImage, FiAlignLeft, FiSave } from "react-icons/fi";
import ImageWithFallback from "./ImageWithFallback";
import CustomSelect from "./CustomSelect";
import FileUploadField from "./FileUploadField";

function AdminEditProducts() {
  IsLogedIn();

  const { productid } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [oldPhoto, setOldPhoto] = useState("");
  const [photo, setPhoto] = useState(null);
  const [stock, setStock] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([
      api.get(`/products/${productid}`),
      api.get("/categories"),
    ])
      .then(([prodRes, catRes]) => {
        const p = prodRes.data.data;
        if (p) {
          setTitle(p.title || "");
          setDescription(p.description || "");
          setPrice(p.price ?? "");
          setStock(p.stock ?? "");
          setCategoryId(p.categoryId ?? "");
          setOldPhoto(p.imageUrl || "");
        }
        setCategories(catRes.data.data || []);
      })
      .catch((err) => showError(getErrorMessage(err, "Failed to load product.")));
  }, [productid]);

  const UpdateProduct = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("price", price);
      formData.append("stock", stock);
      formData.append("description", description);
      formData.append("categoryId", categoryId);
      if (photo) formData.append("image", photo);

      const res = await api.patch(`/products/${productid}`, formData);
      showMessage(res.data.message || "Product updated!");
      setTimeout(() => navigate("/admin-products"), 600);
    } catch (err) {
      showError(getErrorMessage(err, "Could not update product."));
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
            <h1 className="adm-page-hero__title">Edit Product</h1>
            <p className="adm-page-hero__sub">Update the product details below</p>
          </div>
        </div>

        <div className="adm-card adm-form-card">
          <div className="adm-card__head">
            <h2 className="adm-card__title"><FiPackage /> Product Information</h2>
          </div>
          <div className="adm-card__body">
            <form encType="multipart/form-data" onSubmit={UpdateProduct}>
              <div className="adm-form-grid">
                <div className="adm-form-group">
                  <label className="adm-form-label" htmlFor="ep-title"><FiPackage /> Product Title</label>
                  <input
                    id="ep-title"
                    type="text"
                    className="adm-form-input"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label" htmlFor="ep-stock"><FiLayers /> Stock Quantity</label>
                  <input
                    id="ep-stock"
                    type="number"
                    className="adm-form-input"
                    required
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                  />
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label"><FiTag /> Category</label>
                  <CustomSelect
                    value={String(categoryId)}
                    onChange={setCategoryId}
                    placeholder="Select a category…"
                    ariaLabel="Category"
                    options={categories.map((cat) => ({ value: String(cat.id), label: cat.title }))}
                  />
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label" htmlFor="ep-price"><FiDollarSign /> Price (₹)</label>
                  <input
                    id="ep-price"
                    type="number"
                    className="adm-form-input"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>

                <div className="adm-form-group adm-form-group--full">
                  <label className="adm-form-label" htmlFor="ep-photo"><FiImage /> Replace Photo</label>
                  <FileUploadField
                    id="ep-photo"
                    file={photo}
                    onChange={setPhoto}
                  />
                  {oldPhoto && (
                    <div className="adm-form-preview">
                      <p className="adm-form-label">Current Photo</p>
                      <ImageWithFallback
                        src={oldPhoto}
                        alt="current product"
                        style={{ width: 120, height: 120 }}
                      />
                    </div>
                  )}
                </div>

                <div className="adm-form-group adm-form-group--full">
                  <label className="adm-form-label" htmlFor="ep-desc"><FiAlignLeft /> Product Description</label>
                  <textarea
                    id="ep-desc"
                    className="adm-form-textarea"
                    rows={5}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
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

export default AdminEditProducts;
