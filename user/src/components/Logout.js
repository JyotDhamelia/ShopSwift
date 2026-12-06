import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { clearAuthSession } from "../helpers/authStorage";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    clearAuthSession();
    navigate("/");
  }, [navigate]);

  return null;
}

export default Logout;
