import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Logout() {
  const navigate = useNavigate();
  const [, , removeCookie] = useCookies(["user"]);

  useEffect(() => {
    removeCookie("userid");
    navigate("/");
  }, [navigate, removeCookie]);

  return null;
}
export default Logout;
