import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminRegister() {
  const [form, setForm] = useState({ username: "", email: "", password: "", confirm_password: "" });
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const API_BASE = 'http://127.0.0.1:8000';
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/register/register/admin/`, form);
      alert("Admin registered successfully!");
      navigate("/admin/login");
      // } catch (err) {
      //   alert(err.response?.data?.detail || "Registration failed");
      // }
    } catch (err) {
  if (err.response && err.response.data) {
    const data = err.response.data;
    const errorMessage =
      data.password?.[0] ||
      data.email?.[0] ||
      data.username?.[0] ||
      data.confirm_password?.[0] ||
      data.detail ||
      "Registration failed";
    setError(errorMessage);
  } else {
    setError("Something went wrong");
  }
}

  };

  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Left Side - Form */}
        <div className="col-md-6">
          <div className="card shadow p-4 border-0">
            <div className="d-flex">
              <img src="/qr-code.png" alt="Logo" style={{width: "40px",height: "40px",marginRight: 10,}}/>
              <h2 className="mb-4 text-primary fw-bold mb-3">QRCentral</h2>
            </div>
            
            <h3 className="text-bordered mb-3 fw-bold">Create Account</h3>
            <h5 className="mb-4">It's free and only takes a few seconds.</h5>

            <form onSubmit={handleSubmit}>
              <div className="mb-3 input-group">
                <span class="input-group-text"><i class="bi-person-circle"></i></span>
                <input type="text" name="username" className="form-control" placeholder="User Name" onChange={handleChange} required/></div>
              <div className="mb-3 input-group">
                <span class="input-group-text"><i class="bi bi-envelope-at"></i></span>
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

                      {/* {error && <p style={{ color: "red" }}>{error}</p>} */}
                {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

              <button type="submit" className="btn w-100" style={{backgroundColor:"#00bfa6", color:"white"}}>Sign up now</button>
            </form>
            <p className="mt-3 text-center">
              Already have an account?{" "}
              <a href="/admin/login" className="text-decoration-none text-primary fw-semibold">
                Log in
              </a>
            </p>
          </div>
        </div>
        {/* Right Side - Image */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
         {/* <video
            src="/videos/qr6.mp4"
            controls
            className="img-fluid rounded shadow"
            style={{ maxHeight: "500px", objectFit: "cover" }}
          /> */}
          <video
            src="/videos/qr6.mp4"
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
