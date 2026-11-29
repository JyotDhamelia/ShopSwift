import { React, useEffect, useState } from "react";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import axios from "axios";
import BaseAddress from "../helpers/BaseAddress";
import { Link } from "react-router-dom";
import IsLogedIn from "../helpers/FunctionalCookies";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { withCookies } from "react-cookie";
import { FiPackage, FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import ImageWithFallback from "./ImageWithFallback";

function AdminProducts() {
  IsLogedIn();
  let [product, setProduct] = useState([]);

  let DeleteProduct = (e, id) => {
    e.preventDefault();
    let apiAddress = BaseAddress() + "delete_product.php?id=" + id;
    axios({ method: "get", responseType: "json", url: apiAddress })
      .then(response => {
        let error = response.data[0]["error"];
        if (error !== "no") showError(error);
        else {
          showMessage(response.data[1]["message"]);
          setProduct(product.filter(item => item.id !== id));
        }
      })
      .catch(() => showError("Something went wrong."));
  };

  useEffect(() => {
    if (product.length === 0) {
      axios({ method: "get", url: BaseAddress() + "product.php", responseType: "json" })
        .then(response => {
          let data = response.data;
          if (data[0]["error"] !== "no") showError(data[0]["error"]);
          else if (data[1]["total"] === 0) showError("No products available");
          else { data.splice(0, 2); setProduct(data); }
        })
        .catch(() => showError("Something went wrong."));
    }
  });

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
              <p className="adm-page-hero__sub">{product.length} product{product.length !== 1 ? "s" : ""} in catalogue</p>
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
                  {product.map(item => (
                    <tr key={item.id} className="adm-table__row">
                      <td className="adm-table__cell"><span className="adm-badge adm-badge--orange">#{item.id}</span></td>
                      <td className="adm-table__cell" style={{ textTransform: "capitalize" }}>{item.categorytitle}</td>
                      <td className="adm-table__cell" style={{ textTransform: "capitalize", fontWeight: 600 }}>{item.title}</td>
                      <td className="adm-table__cell">
                        <ImageWithFallback
                          alt={item.title}
                          src={"https://theeasylearnacademy.com/shop/images/product/" + item.photo}
                        />
                      </td>
                      <td className="adm-table__cell" style={{ fontWeight: 700, color: "var(--clr-orange-500)" }}>₹{item.price}</td>
                      <td className="adm-table__cell"><span className="adm-badge adm-badge--green">{item.stock} pcs</span></td>
                      <td className="adm-table__cell">
                        <div style={{ display: "flex", gap: "8px" }}>
                          <Link to={"/admin-edit-products/" + item.id} className="adm-btn adm-btn--outline adm-btn--sm">
                            <FiEdit2 /> Edit
                          </Link>
                          <button
                            className="adm-btn adm-btn--danger adm-btn--sm"
                            onClick={e => DeleteProduct(e, item.id)}
                          >
                            <FiTrash2 /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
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

export default withCookies(AdminProducts);
