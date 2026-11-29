import { React, useEffect, useState } from "react";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import BaseAddress from "../helpers/BaseAddress";
import axios from "axios";
import IsLogedIn from "../helpers/FunctionalCookies";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiPlusCircle, FiPackage, FiTag, FiLayers, FiDollarSign, FiImage, FiAlignLeft } from "react-icons/fi";

export default function AdminInsertProducts() {
  IsLogedIn();

  let [title, setTitle] = useState("");
  let [categoryid, setCategoryid] = useState("");
  let [stock, setStock] = useState("");
  let [price, setPrice] = useState("");
  let [detail, setDetail] = useState("");
  let [photo, setPhoto] = useState("");
  let [category, setCategory] = useState([]);

  let FetchCategory = function () {
    if (category.length === 0) {
      let ApiAddress = BaseAddress() + "category.php";
      axios({ method: "get", url: ApiAddress, responseType: "json" })
        .then((response) => {
          if (response.status === 200) {
            let data = response.data;
            if (data[0]["error"] !== "no") {
              showError("Error fetching categories");
            } else if (data[1]["total"] === 0) {
              showError("No categories found");
            } else {
              data.splice(0, 2);
              setCategory(data);
            }
          }
        })
        .catch(() => showError("Oops! Something went wrong."));
    }
  };

  useEffect(() => { FetchCategory(); });

  let InsertProducts = function (e) {
    e.preventDefault();
    var ApiAddress = BaseAddress() + "insert_product.php";
    var formData = new FormData();
    formData.append("categoryid", categoryid);
    formData.append("name", title);
    formData.append("price", price);
    formData.append("stock", stock);
    formData.append("photo", photo);
    formData.append("detail", detail);
    axios({
      method: "post", url: ApiAddress, responseType: "json", data: formData,
      config: { header: { "content-type": "enctype/form-data" } },
    })
      .then((response) => {
        if (response.status === 200) {
          let data = response.data;
          if (data[0]["error"] !== "no") showError("Could not insert product");
          else if (data[1]["success"] === "yes") {
            showMessage(data[2]["message"]);
            window.location = "/admin-products";
          }
        }
      })
      .catch(() => showError("Oops! Something went wrong."));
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
            <form method="post" encType="multipart/form-data" onSubmit={(e) => InsertProducts(e)}>
              <div className="adm-form-grid">
                <div className="adm-form-group">
                  <label className="adm-form-label"><FiPackage /> Product Title</label>
                  <input
                    type="text"
                    className="adm-form-input"
                    placeholder="e.g. Premium Wireless Headphones"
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
                    placeholder="e.g. 100"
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
                    placeholder="e.g. 1999"
                    name="price"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>

                <div className="adm-form-group adm-form-group--full">
                  <label className="adm-form-label"><FiImage /> Product Photo</label>
                  <input
                    type="file"
                    className="adm-form-input adm-form-file"
                    name="photo"
                    accept="image/*"
                    required
                    onChange={(e) => setPhoto(e.target.files[0])}
                  />
                </div>

                <div className="adm-form-group adm-form-group--full">
                  <label className="adm-form-label"><FiAlignLeft /> Product Description</label>
                  <textarea
                    className="adm-form-textarea"
                    name="detail"
                    placeholder="Enter a detailed product description…"
                    rows={5}
                    required
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                  />
                </div>
              </div>

              <div className="adm-form-actions">
                <button type="submit" className="adm-btn adm-btn--primary">
                  <FiPlusCircle /> Add Product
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
