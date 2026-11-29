import { useCookies } from "react-cookie";

function AdminLogout() {
    const [, , removeCookie] = useCookies('user');
    removeCookie('userid');
    window.location = '/';
}

export default AdminLogout;