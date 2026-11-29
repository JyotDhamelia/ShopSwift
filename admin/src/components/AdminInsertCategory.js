import React, { useState } from "react";
import AdminMenu from "./AdminMenu";
import Footer from "./Footer";
import BaseAddress from "../helpers/BaseAddress";
import axios from "axios";
import IsLogedIn from "../helpers/FunctionalCookies";
import showError, { showMessage } from "../helpers/toast-message";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiPlusCircle, FiGrid, FiImage, FiToggleLeft } from "react-icons/fi";

export default function AdminInsertCategory() {
  IsLogedIn();

  let [title, setTitle] = useState("");
  let [photo, setPhoto] = useState("");
  let [isLive, setisLive] = useState("1");

  let InsertCategory = function (event) {
    event.preventDefault();
    let ApiAddress = BaseAddress() + "insert_category.php";
    let formData = new FormData();
    formData.append("title", title);
    formData.append("photo", photo);
    formData.append("status", isLive);
    axios({
      method: "post", url: ApiAddress, responseType: "json", data: formData,
      config: { header: { "content-type": "enctype/form-data" } },
    })
      .then((response) => {
        if (response.status === 200) {
          let data = response.data;
          if (data[0]["error"] !== "no") showError("Could not insert category");
          else if (data[1]["success"] === "yes") {
            showMessage(data[2]["message"]);
            window.location = "/admin-category";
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
            <h1 className="adm-page-hero__title">Add New Category</h1>
            <p className="adm-page-hero__sub">Create a new product category for the store</p>
          </div>
        </div>

        <div className="adm-card adm-form-card adm-form-card--narrow">
          <div className="adm-card__head">
            <h2 className="adm-card__title"><FiGrid /> Category Details</h2>
          </div>
          <div className="adm-card__body">
            <form method="post" encType="multipart/form-data" onSubmit={(e) => InsertCategory(e)}>
              <div className="adm-form-group">
                <label className="adm-form-label"><FiGrid /> Category Title</label>
                <input
                  type="text"
                  className="adm-form-input"
                  placeholder="e.g. Electronics"
                  name="title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="adm-form-grid">
                <div className="adm-form-group">
                  <label className="adm-form-label"><FiImage /> Category Photo</label>
                  <input
                    type="file"
                    className="adm-form-input adm-form-file"
                    name="photo"
                    accept="image/*"
                    required
                    onChange={(e) => setPhoto(e.target.files[0])}
                  />
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label"><FiToggleLeft /> Visibility</label>
                  <div className="adm-radio-group">
                    <label className="adm-radio-label">
                      <input
                        type="radio"
                        name="status"
                        id="yes"
                        defaultChecked
                        required
                        value="1"
                        onChange={(e) => setisLive(e.target.value)}
                      />
                      <span>Live (Visible)</span>
                    </label>
                    <label className="adm-radio-label">
                      <input
                        type="radio"
                        name="status"
                        id="no"
                        required
                        value="0"
                        onChange={(e) => setisLive(e.target.value)}
                      />
                      <span>Hidden</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="adm-form-actions">
                <button type="submit" className="adm-btn adm-btn--primary">
                  <FiPlusCircle /> Add Category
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
