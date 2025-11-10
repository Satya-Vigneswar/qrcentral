import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Stats(){
  const [email, setEmail] = useState("");
   const [qrs, setQrs] = useState([]);
    const[vqrs,setVqrs] = useState([]);
    const[uqrs,setUqrs] = useState([]);
    const navigate = useNavigate();

    useEffect(()=>{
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
      fetchTextQr();
      fetchVCardQr();
      fetchURL();
    },[])

     const handlelogout = () => {
    localStorage.removeItem("admintoken");
    sessionStorage.clear();
    navigate('/admin/login/');
  }

    async function fetchTextQr(){
    fetch("http://localhost:8000/qrgenerate/qrtext/")
      .then((res) => res.json())
      .then((data) => setQrs(data));
  }
  async function fetchVCardQr(){
    fetch("http://localhost:8000/qrgenerate/qrvcard/")
      .then((res) => res.json())
      .then((data) => setVqrs(data));
  }
  async function fetchURL(){
    fetch("http://localhost:8000/qrgenerate/qrurl/")
      .then((res) => res.json())
      .then((data) => setUqrs(data));
  }
    return(
        <div className="p-3">
          <div className="d-flex align-items-center justify-content-end gap-2 mb-3">
        <div className="text-end me-2">
          <p className="mb-0 fw-semibold">{email || "Loading..."}</p>
          <small className="text-muted">Admin</small>
        </div>
        <img src="/images/profile.png" alt="profile" className="rounded-circle"
           style={{ width: "40px", height: "40px", objectFit: "cover" }}/>
        {/* <i className="bi bi-chevron-down fs-5"></i> */}
        <button onClick={handlelogout} className="btn btn-secondary rounded-3">Logout</button>
      </div>
          <h3>Stats</h3>
          <section className="row gx-3 gy-3 p-3">
        <div className="col-12 col-sm-6 col-lg-3 bg-white shadow p-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <h3>{qrs.length+vqrs.length+uqrs.length}</h3>
          </div>
          <h5 className="mt-2">Total QR Codes</h5>
        </div>

        <div className="col-12 col-sm-6 col-lg-3 bg-white shadow p-3 pt-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <h3>0</h3>
          </div>
          <h5 className="mt-2">Total Scans</h5>
        </div>

        <div className="col-12 col-sm-6 col-lg-3 bg-white shadow p-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <h3>0</h3>
            
          </div>
          <h5 className="mt-2">Total Unique Codes</h5>
        </div>

        <div className="col-12 col-sm-6 col-lg-3 bg-white shadow p-3" style={{ height: "155px" }}>
          <div className="d-flex align-items-center justify-content-between">
            <h3>0</h3>
          </div>
          <h5 className="mt-2">Total Visits</h5>
        </div>
      </section>
      
        </div>
    )
}