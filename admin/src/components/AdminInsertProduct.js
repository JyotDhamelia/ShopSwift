import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import api, { getErrorMessage } from "../services/api";
import IsLogedIn from "../helpers/FunctionalCookies";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiPlusCircle, FiPackage, FiTag, FiLayers, FiDollarSign, FiImage, FiAlignLeft } from "react-icons/fi";
import CustomSelect from "./CustomSelect";
import FileUploadField from "./FileUploadField";

export default function AdminInsertProducts() {
  IsLogedIn();

  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [stock, setStock] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState(null);
  const [categories, setCategories] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/categories")
      .then((res) => setCategories(res.data.data || []))
      .catch((err) => showError(getErrorMessage(err, "Error fetching categories.")));
  }, []);

  const InsertProducts = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("categoryId", categoryId);
      formData.append("title", title);
      formData.append("price", price);
      formData.append("stock", stock);
      formData.append("description", description);
      if (photo) formData.append("image", photo);

      const res = await api.post("/products", formData);
      showMessage(res.data.message || "Product added!");
      setTimeout(() => navigate("/admin-products"), 600);
    } catch (err) {
      showError(getErrorMessage(err, "Could not insert product."));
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
            <h1 className="adm-page-hero__title">Add New Product</h1>
            <p className="adm-page-hero__sub">Fill in the details to list a new product</p>
          </div>
        </div>

        <div className="adm-card adm-form-card">
          <div className="adm-card__head">
            <h2 className="adm-card__title"><FiPackage /> Product Information</h2>
          </div>
          <div className="adm-card__body">
            <form encType="multipart/form-data" onSubmit={InsertProducts}>
              <div className="adm-form-grid">
                <div className="adm-form-group">
                  <label className="adm-form-label" htmlFor="p-title"><FiPackage /> Product Title</label>
                  <input
                    id="p-title"
                    type="text"
                    className="adm-form-input"
                    placeholder="e.g. Premium Wireless Headphones"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label" htmlFor="p-stock"><FiLayers /> Stock Quantity</label>
                  <input
                    id="p-stock"
                    type="number"
                    className="adm-form-input"
                    placeholder="e.g. 100"
                    required
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                  />
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label"><FiTag /> Category</label>
                  <CustomSelect
                    value={categoryId}
                    onChange={setCategoryId}
                    placeholder="Select a category…"
                    ariaLabel="Category"
                    options={categories.map((cat) => ({ value: String(cat.id), label: cat.title }))}
                  />
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label" htmlFor="p-price"><FiDollarSign /> Price (₹)</label>
                  <input
                    id="p-price"
                    type="number"
                    className="adm-form-input"
                    placeholder="e.g. 1999"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>

                <div className="adm-form-group adm-form-group--full">
                  <label className="adm-form-label" htmlFor="p-photo"><FiImage /> Product Photo</label>
                  <FileUploadField
                    id="p-photo"
                    file={photo}
                    onChange={setPhoto}
                    required
                  />
                </div>

                <div className="adm-form-group adm-form-group--full">
                  <label className="adm-form-label" htmlFor="p-desc"><FiAlignLeft /> Product Description</label>
                  <textarea
                    id="p-desc"
                    className="adm-form-textarea"
                    placeholder="Enter a detailed product description…"
                    rows={5}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              </div>

              <div className="adm-form-actions">
                <button type="submit" disabled={submitting} className="adm-btn adm-btn--primary">
                  <FiPlusCircle /> {submitting ? "Adding..." : "Add Product"}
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
