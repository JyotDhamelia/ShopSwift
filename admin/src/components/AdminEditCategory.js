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
import { FiEdit, FiGrid, FiImage, FiToggleLeft, FiSave } from "react-icons/fi";

function AdminEditCategory() {
  IsLogedIn();

  let [title, setTitle] = useState("");
  let [photo, setPhoto] = useState("");
  let [oldPhoto, setOldPhoto] = useState("");
  let [islive, setIsLive] = useState("1");
  let [id, setId] = useState("");
  let [IsDataFetched, setIsDataFetched] = useState(false);

  let FetchData = function () {
    if (!IsDataFetched) {
      let url = window.location.href;
      let cid = url.substring(url.lastIndexOf("/") + 1);
      setId(cid);
      let apiAddress = BaseAddress() + "category.php?id=" + cid;
      axios({ url: apiAddress, method: "get", responseType: "json" })
        .then((response) => {
          if (response.status === 200) {
            let data = response.data;
            if (data[0]["error"] !== "no") { showError(data[0]["error"]); return; }
            if (data[1]["total"] === 0) { showError("No category found"); return; }
            setTitle(data[2]["title"]);
            setOldPhoto(data[2]["photo"]);
            setIsLive(data[2]["status"]);
            setIsDataFetched(true);
          }
        })
        .catch(() => showError("Oops! Something went wrong."));
    }
  };

  let UpdateCategory = function (event) {
    event.preventDefault();
    let apiAddress = BaseAddress() + "update_category.php";
    let formData = new FormData();
    formData.append("title", title);
    formData.append("photo", photo);
    formData.append("status", islive);
    formData.append("id", id);
    axios({
      method: "post", url: apiAddress, responseType: "json", data: formData,
      config: { header: { "content-type": "enctype/form-data" } },
    })
      .then((response) => {
        if (response.status === 200) {
          let data = response.data;
          if (data[0]["error"] !== "no") { showError(data[0]["error"]); return; }
          if (data[1]["success"] === "yes") {
            showMessage(data[2]["message"]);
            window.location = "/admin-category";
          }
        }
      })
      .catch(() => showError("Oops! Something went wrong."));
  };

  useEffect(() => { FetchData(); });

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
            <form method="post" encType="multipart/form-data" onSubmit={(e) => UpdateCategory(e)}>
              <div className="adm-form-group">
                <label className="adm-form-label"><FiGrid /> Category Title</label>
                <input
                  type="text"
                  className="adm-form-input"
                  name="title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="adm-form-grid">
                <div className="adm-form-group">
                  <label className="adm-form-label"><FiImage /> Replace Photo</label>
                  <input
                    type="file"
                    className="adm-form-input adm-form-file"
                    name="photo"
                    accept="image/*"
                    onChange={(e) => setPhoto(e.target.files[0])}
                  />
                  {oldPhoto && (
                    <div className="adm-form-preview">
                      <p className="adm-form-label">Current Photo</p>
                      <img
                        src={"https://theeasylearnacademy.com/shop/images/category/" + oldPhoto}
                        alt="current category"
                        className="adm-form-preview__img"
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
                        id="yes"
                        required
                        value="1"
                        checked={islive === "1"}
                        onChange={(e) => setIsLive("1")}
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
                        checked={islive === "0"}
                        onChange={(e) => setIsLive("0")}
                      />
                      <span>Hidden</span>
                    </label>
                  </div>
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

export default withCookies(AdminEditCategory);
