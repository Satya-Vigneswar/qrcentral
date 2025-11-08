import { useNavigate } from "react-router-dom";
export default function TypeQr(){

  const navigate = useNavigate();
   const handlelogout = () => {
    localStorage.removeItem("admintoken");
    sessionStorage.clear();
    navigate('/admin/login/');
  }
    return(
        <div>
          <h1>My QR Codes</h1>
          <button
                  onClick={handlelogout}
                  className="fw-semibold nav-item rounded text-decoration-none d-block w-100 text-start px-3 py-2 text-dark btn btn-link btn-danger"
                  style={{ textDecoration: "none" }}
                >
                  Logout
            </button>
        </div>
    )
}