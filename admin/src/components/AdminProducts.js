import React, { useEffect, useState, useCallback } from "react";
import AdminMenu from "./AdminMenu";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import api, { getErrorMessage } from "../services/api";
import IsLogedIn from "../helpers/FunctionalCookies";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiPackage, FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import ImageWithFallback from "./ImageWithFallback";

function AdminProducts() {
  IsLogedIn();

  const [products, setProducts] = useState([]);

  const fetchProducts = useCallback(async () => {
    try {
      const res = await api.get("/products", { params: { limit: 48 } });
      setProducts(res.data.data || []);
    } catch (err) {
      showError(getErrorMessage(err, "Failed to fetch products."));
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const DeleteProduct = async (e, id) => {
    e.preventDefault();
    try {
      const res = await api.delete(`/products/${id}`);
      showMessage(res.data.message || "Product deleted.");
      setProducts((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      showError(getErrorMessage(err, "Could not delete product."));
    }
  };

  return (
    <>
      <AdminMenu />
      <ToastContainer />

      <main className="adm-page">
        <div className="adm-page-hero" style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div className="adm-page-hero__icon"><FiPackage /></div>
            <div>
              <h1 className="adm-page-hero__title">Manage Products</h1>
              <p className="adm-page-hero__sub">
                {products.length} product{products.length !== 1 ? "s" : ""} in catalogue
              </p>
            </div>
          </div>
          <Link to="/admin-insert-products" className="adm-btn adm-btn--primary">
            <FiPlus /> Add Product
          </Link>
        </div>

        <div className="adm-card">
          <div className="adm-card__head">
            <FiPackage style={{ color: "var(--clr-orange-500)" }} />
            <span className="adm-card__title">All Products</span>
          </div>
          <div className="adm-card__body" style={{ padding: 0 }}>
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th className="adm-table__head">ID</th>
                    <th className="adm-table__head">Category</th>
                    <th className="adm-table__head">Product Name</th>
                    <th className="adm-table__head">Photo</th>
                    <th className="adm-table__head">Price</th>
                    <th className="adm-table__head">Stock</th>
                    <th className="adm-table__head">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="adm-table__empty">No products found.</td>
                    </tr>
                  ) : (
                    products.map((item) => (
                      <tr key={item.id} className="adm-table__row">
                        <td className="adm-table__cell">
                          <span className="adm-badge adm-badge--orange">#{item.id}</span>
                        </td>
                        <td className="adm-table__cell" style={{ textTransform: "capitalize" }}>
                          {item.category?.title || "—"}
                        </td>
                        <td className="adm-table__cell" style={{ textTransform: "capitalize", fontWeight: 600 }}>
                          {item.title}
                        </td>
                        <td className="adm-table__cell">
                          <ImageWithFallback alt={item.title} src={item.imageUrl} />
                        </td>
                        <td className="adm-table__cell" style={{ fontWeight: 700, color: "var(--clr-orange-500)" }}>
                          ₹{item.price}
                        </td>
                        <td className="adm-table__cell">
                          <span className={`adm-badge ${item.stock > 5 ? "adm-badge--green" : "adm-badge--red"}`}>
                            {item.stock} pcs
                          </span>
                        </td>
                        <td className="adm-table__cell">
                          <div style={{ display: "flex", gap: "8px" }}>
                            <Link to={`/admin-edit-products/${item.id}`} className="adm-btn adm-btn--outline adm-btn--sm">
                              <FiEdit2 /> Edit
                            </Link>
                            <button
                              className="adm-btn adm-btn--danger adm-btn--sm"
                              onClick={(e) => DeleteProduct(e, item.id)}
                            >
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

export default AdminProducts;
