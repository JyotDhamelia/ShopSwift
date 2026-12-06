import { useEffect } from "react";
import { clearAdminSession } from "../helpers/adminAuth";

function AdminLogout() {
  useEffect(() => {
    clearAdminSession();
    window.location = "/";
  }, []);

  return null;
}

export default AdminLogout;
