import React, { useState, useEffect } from "react";
import Footer from "./Footer";
import AdminMenu from "./AdminMenu";
import { withCookies } from "react-cookie";
import axios from "axios";
import BaseAddress from "../helpers/BaseAddress";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import IsLogedIn from "../helpers/FunctionalCookies";
import { FiEdit, FiPackage, FiTag, FiLayers, FiDollarSign, FiImage, FiAlignLeft, FiSave } from "react-icons/fi";

function AdminEditProducts() {
  IsLogedIn();

  let [title, setTitle] = useState("");
  let [categoryid, setCategoryid] = useState("");
  let [category, setCategory] = useState([]);
  let [price, setPrice] = useState("");
  let [detail, setDetail] = useState("");
  let [photo, setPhoto] = useState("");
  let [stock, setStock] = useState("");
  let [id, setId] = useState("");
  let [IsDataFetched, setIsDataFetched] = useState(false);

  let FetchProductData = function () {
    if (!IsDataFetched) {
      let url = window.location.href;
      let pid = url.substring(url.lastIndexOf("/") + 1);
      setId(pid);
      let apiAddress = BaseAddress() + "product.php?productid=" + pid;
      axios({ url: apiAddress, method: "get", encodingType: "json" })
        .then((response) => {
          if (response.status === 200) {
            let data = response.data;
            if (data[0]["error"] !== "no") { showError(data[0]["error"]); return; }
            if (data[1]["total"] === 0) { showError("No product found"); return; }
            setTitle(data[2]["title"]);
            setDetail(data[2]["detail"]);
            setPrice(data[2]["price"]);
            setStock(data[2]["stock"]);
            setCategoryid(data[2]["categoryid"]);
            setPhoto(data[2]["photo"]);
            setIsDataFetched(true);
          }
        })
        .catch(() => showError("Oops! Something went wrong."));
    }
  };

  let FetchCategoryData = function () {
    if (!IsDataFetched) {
      let apiAddress = BaseAddress() + "category.php";
      axios({ url: apiAddress, method: "get", encodingType: "json" })
        .then((response) => {
          if (response.status === 200) {
            let data = response.data;
            if (data[0]["error"] !== "no") { showError(data[0]["error"]); return; }
            if (data[1]["total"] === 0) { showError("No categories found"); return; }
            data.splice(0, 2);
            setCategory(data);
            setIsDataFetched(true);
          }
        })
        .catch(() => showError("Oops! Something went wrong."));
    }
  };

  let UpdateProduct = function (event) {
    event.preventDefault();
    let apiAddress = BaseAddress() + "update_product.php";
    let formData = new FormData();
    formData.append("name", title);
    formData.append("photo", photo);
    formData.append("price", price);
    formData.append("stock", stock);
    formData.append("detail", detail);
    formData.append("productid", id);
    formData.append("categoryid", categoryid);
    axios({
      method: "post", encType: "json", url: apiAddress, data: formData,
      config: { header: { "content-type": "enctype/form-data" } },
    })
      .then((response) => {
        if (response.status === 200) {
          let data = response.data;
          if (data[0]["error"] !== "no") { showError(data[0]["error"]); return; }
          if (data[1]["success"] === "yes") {
            showMessage(data[2]["message"]);
            window.location = "/admin-products";
          }
        }
      })
      .catch(() => showError("Oops! Something went wrong."));
  };

  useEffect(() => {
    FetchProductData();
    FetchCategoryData();
  });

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
            <form method="post" encType="multipart/form-data" onSubmit={(e) => UpdateProduct(e)}>
              <div className="adm-form-grid">
                <div className="adm-form-group">
                  <label className="adm-form-label"><FiPackage /> Product Title</label>
                  <input
                    type="text"
                    className="adm-form-input"
                    name="title"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label"><FiLayers /> Stock Quantity</label>
                  <input
                    type="number"
                    className="adm-form-input"
                    name="stock"
                    required
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                  />
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label"><FiTag /> Category</label>
                  <select
                    className="adm-form-select"
                    name="category"
                    required
                    value={categoryid}
                    onChange={(e) => setCategoryid(e.target.value)}
                  >
                    <option value="">Select a category…</option>
                    {category.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.title}</option>
                    ))}
                  </select>
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label"><FiDollarSign /> Price (₹)</label>
                  <input
                    type="number"
                    className="adm-form-input"
                    name="price"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>

                <div className="adm-form-group adm-form-group--full">
                  <label className="adm-form-label"><FiImage /> Replace Photo</label>
                  <input
                    type="file"
                    className="adm-form-input adm-form-file"
                    name="photo"
                    accept="image/*"
                    onChange={(e) => setPhoto(e.target.files[0])}
                  />
                  {photo && typeof photo === "string" && (
                    <div className="adm-form-preview">
                      <p className="adm-form-label">Current Photo</p>
                      <img
                        src={"https://theeasylearnacademy.com/shop/images/product/" + photo}
                        alt="current product"
                        className="adm-form-preview__img"
                      />
                    </div>
                  )}
                </div>

                <div className="adm-form-group adm-form-group--full">
                  <label className="adm-form-label"><FiAlignLeft /> Product Description</label>
                  <textarea
                    className="adm-form-textarea"
                    name="detail"
                    rows={5}
                    required
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                  />
                </div>
              </div>

              <div className="adm-form-actions">
                <button type="submit" className="adm-btn adm-btn--primary">
                  <FiSave /> Save Changes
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

export default withCookies(AdminEditProducts);
