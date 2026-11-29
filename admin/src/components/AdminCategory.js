import { React, useEffect, useState } from "react";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import axios from "axios";
import BaseAddress from "../helpers/BaseAddress";
import { Link } from "react-router-dom";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import IsLogedIn from "../helpers/FunctionalCookies";
import { withCookies } from "react-cookie";
import { FiGrid, FiPlus, FiEdit2, FiTrash2, FiCheckCircle, FiXCircle } from "react-icons/fi";
import ImageWithFallback from "./ImageWithFallback";

function AdminCategory() {
  IsLogedIn();
  let [category, setCategory] = useState([]);

  let DeleteCategory = (e, id) => {
    e.preventDefault();
    let apiAddress = BaseAddress() + "delete_category.php?id=" + id;
    axios({ method: "get", responseType: "json", url: apiAddress })
      .then(response => {
        let error = response.data[0]["error"];
        if (error !== "no") showError(error);
        else {
          showMessage(response.data[1]["message"]);
          setCategory(category.filter(item => item.id !== id));
        }
      })
      .catch(() => showError("Something went wrong."));
  };

  useEffect(() => {
    if (category.length === 0) {
      axios({ method: "get", url: BaseAddress() + "category.php", responseType: "json" })
        .then(response => {
          let data = response.data;
          if (data[0]["error"] !== "no") showError(data[0]["error"]);
          else if (data[1]["total"] === 0) showError("No categories available");
          else { data.splice(0, 2); setCategory(data); }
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
            <div className="adm-page-hero__icon"><FiGrid /></div>
            <div>
              <h1 className="adm-page-hero__title">Manage Categories</h1>
              <p className="adm-page-hero__sub">{category.length} categor{category.length !== 1 ? "ies" : "y"}</p>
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
                  {category.map(item => (
                    <tr key={item.id} className="adm-table__row">
                      <td className="adm-table__cell"><span className="adm-badge adm-badge--orange">#{item.id}</span></td>
                      <td className="adm-table__cell" style={{ textTransform: "capitalize", fontWeight: 600 }}>{item.title}</td>
                      <td className="adm-table__cell">
                        <ImageWithFallback
                          alt={item.title}
                          src={"https://theeasylearnacademy.com/shop/images/category/" + item.photo}
                        />
                      </td>
                      <td className="adm-table__cell">
                        {String(item.islive) === "1"
                          ? <span className="adm-badge adm-badge--green"><FiCheckCircle /> Yes</span>
                          : <span className="adm-badge adm-badge--red"><FiXCircle /> No</span>
                        }
                      </td>
                      <td className="adm-table__cell">
                        <div style={{ display: "flex", gap: "8px" }}>
                          <Link to={"/admin-edit-category/" + item.id} className="adm-btn adm-btn--outline adm-btn--sm">
                            <FiEdit2 /> Edit
                          </Link>
                          <button className="adm-btn adm-btn--danger adm-btn--sm" onClick={e => DeleteCategory(e, item.id)}>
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

export default withCookies(AdminCategory);
