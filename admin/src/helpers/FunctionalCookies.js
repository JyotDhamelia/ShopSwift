import { useEffect } from "react";
import { isAdminAuthenticated } from "./adminAuth";

function IsLogedIn() {
  useEffect(() => {
    if (!isAdminAuthenticated()) {
      window.location = "/";
    }
  }, []);
}

export default IsLogedIn;
