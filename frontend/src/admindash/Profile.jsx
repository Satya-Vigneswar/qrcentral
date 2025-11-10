import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("access");
        if (token) {
            fetch("http://127.0.0.1:8000/register/user/", {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })
                .then(res => res.json())
                .then(data => setEmail(data.email))
                .catch(err => console.error(err));
        }
    }, [])

    const handlelogout = () => {
        localStorage.removeItem("admintoken");
        sessionStorage.clear();
        navigate('/admin/login/');
    }
    return (
        <div>
            <div className="d-flex align-items-center justify-content-end gap-2 mb-3">
                <div className="text-end me-2">
                    <p className="mb-0 fw-semibold">{email || "Loading..."}</p>
                    <small className="text-muted">Admin</small>
                </div>
                <img src="/images/profile.png" alt="profile" className="rounded-circle"
                    style={{ width: "40px", height: "40px", objectFit: "cover" }} />
                {/* <i className="bi bi-chevron-down fs-5"></i> */}
                <button onClick={handlelogout} className="btn btn-secondary rounded-3">Logout</button>
            </div>

        </div>
    )
}