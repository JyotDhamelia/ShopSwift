import { toast } from 'react-toastify';

export default function showError(message) {
    toast.error(message, {
        position: "bottom-right",
        autoClose: 2500,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
    });
}

export function showMessage(message) {
    toast.success(message, {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
    });
}
