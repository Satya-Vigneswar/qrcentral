import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const API_BASE = 'http://127.0.0.1:8000';

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE}/register/login/`, form);

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      navigate("/admin/dashboard")

    //   if (res.data.role === "admin") {
    //     navigate("/admin/dashboard");
    //   } else if (res.data.role === "sales") {
    //     navigate("/sales/dashboard/");
    //   } else {
    //     navigate("/user/dashboard");
    //   }

    } catch (err) {
      alert(err.response?.data?.detail || "Login failed");
    }
  };

  return (
    <div className="container py-5">
      <div className="row align-items-center">
         {/* Left Side - Login Form */}
        <div className="col-md-6">
          <div className="card shadow p-4 border-0">
            <div className="d-flex">
              <img src="/qr-code.png" alt="Logo" style={{width: "40px",height: "40px",marginRight: 10,}}/>
              <h2 className="text-primary fw-bold mb-3">QRCentral</h2>
            </div>
            <h3 className="text-bordered fw-bold mb-3">Welcome back!</h3>
            <h5 className="mb-4">Enter with your networks or complete your data</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3 input-group">
                <span className="input-group-text"><i class="bi bi-envelope-at"></i></span>
                <input type="email" name="email" className="form-control" placeholder="Email" onChange={handleChange} required/></div>
              
              <div className="mb-3 input-group">
                <span class="input-group-text"><i class="bi bi-lock-fill"></i> </span>
                <input type={showPassword ? "text" : "password"} name="password" className="form-control" placeholder="Password" onChange={handleChange}required/>
                <span
                  className="input-group-text"
                  style={{ cursor: "pointer" }}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={showPassword ? "bi bi-eye-slash" : "bi bi-eye"}></i>
                </span></div>

              <button type="submit" className="btn btn-success w-100" style={{backgroundColor:"#0d6efd", color:"white"}}>Log in</button>
            </form>
            <p className="mt-3 text-center">
              Don’t have an account?{" "}
              <a href="/" className="text-decoration-none text-primary fw-semibold">
                Create an account
              </a>
            </p>
          </div>
        </div>
        {/* Right Side - Image */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
         <video
            src="/videos/qr7.mp4"
            autoPlay
            loop
            muted
            className="img-fluid rounded shadow"
            style={{ maxHeight: "500px", objectFit: "cover" }}
          />
         </div>

       
      </div>
    </div>

  );
}
