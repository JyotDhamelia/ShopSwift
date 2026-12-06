import React, { useEffect, useState, useCallback } from "react";
import AdminMenu from "./AdminMenu";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import api, { getErrorMessage } from "../services/api";
import IsLogedIn from "../helpers/FunctionalCookies";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiGrid, FiPlus, FiEdit2, FiTrash2, FiCheckCircle, FiXCircle } from "react-icons/fi";
import ImageWithFallback from "./ImageWithFallback";

function AdminCategory() {
  IsLogedIn();

  const [categories, setCategories] = useState([]);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data.data || []);
    } catch (err) {
      showError(getErrorMessage(err, "Error fetching categories."));
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const DeleteCategory = async (e, id) => {
    e.preventDefault();
    try {
      const res = await api.delete(`/categories/${id}`);
      showMessage(res.data.message || "Category deleted.");
      setCategories((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      showError(getErrorMessage(err, "Could not delete category."));
    }
  };

  return (
    <>
      <AdminMenu />
      <ToastContainer />

      <main className="adm-page">
        <div className="adm-page-hero" style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div className="adm-page-hero__icon"><FiGrid /></div>
            <div>
              <h1 className="adm-page-hero__title">Manage Categories</h1>
              <p className="adm-page-hero__sub">
                {categories.length} categor{categories.length !== 1 ? "ies" : "y"}
              </p>
            </div>
          </div>
          <Link to="/admin-insert-category" className="adm-btn adm-btn--primary">
            <FiPlus /> Add Category
          </Link>
        </div>

        <div className="adm-card">
          <div className="adm-card__head">
            <FiGrid style={{ color: "var(--clr-orange-500)" }} />
            <span className="adm-card__title">All Categories</span>
          </div>
          <div className="adm-card__body" style={{ padding: 0 }}>
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th className="adm-table__head">ID</th>
                    <th className="adm-table__head">Name</th>
                    <th className="adm-table__head">Photo</th>
                    <th className="adm-table__head">Live</th>
                    <th className="adm-table__head">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="adm-table__empty">No categories found.</td>
                    </tr>
                  ) : (
                    categories.map((item) => (
                      <tr key={item.id} className="adm-table__row">
                        <td className="adm-table__cell">
                          <span className="adm-badge adm-badge--orange">#{item.id}</span>
                        </td>
                        <td className="adm-table__cell" style={{ textTransform: "capitalize", fontWeight: 600 }}>
                          {item.title}
                        </td>
                        <td className="adm-table__cell">
                          <ImageWithFallback alt={item.title} src={item.imageUrl} />
                        </td>
                        <td className="adm-table__cell">
                          {item.isLive
                            ? <span className="adm-badge adm-badge--green"><FiCheckCircle /> Yes</span>
                            : <span className="adm-badge adm-badge--red"><FiXCircle /> No</span>
                          }
                        </td>
                        <td className="adm-table__cell">
                          <div style={{ display: "flex", gap: "8px" }}>
                            <Link to={`/admin-edit-category/${item.id}`} className="adm-btn adm-btn--outline adm-btn--sm">
                              <FiEdit2 /> Edit
                            </Link>
                            <button className="adm-btn adm-btn--danger adm-btn--sm" onClick={(e) => DeleteCategory(e, item.id)}>
                              <FiTrash2 /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default AdminCategory;
