import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
export default function TypeQr() {

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [qrs, setQrs] = useState([]);
  const[vqrs,setVqrs] = useState([]);
  const[uqrs,setUqrs] = useState([]);

  const handlelogout = () => {
    localStorage.removeItem("admintoken");
    sessionStorage.clear();
    navigate('/admin/login/');
  }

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
    fetchTextQr();
    fetchVCardQr();
    fetchURL();
  }, []);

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

  const handleNew = ()=>{
    navigate("/admin/dashboard/newqr")
  }

  return (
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
      <div className="navbar">
        <h3>My QR Codes</h3>
        <button className="btn btn-primary fw-bold rounded-5" onClick={handleNew}>+ Create New</button>
      </div>
      <div className="card bg-light overflow-x-auto w-full mt-3">
        <table className="table">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">S.NO</th>
            <th className="p-2 border">QR</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">QR Type</th>
            <th className="p-2 border">Created</th>
            <th className="p-2 border">State</th>
          </tr>
        </thead>
        <tbody>
          {qrs.map((qr, index) => (
            <tr key={qr.id}>
              <td className="p-2 border">{index + 1}</td>
              <td className="p-2 border text-center">
                <img
                  src={qr.image}
                  alt="QR"
                  style={{ width: "60px", height: "60px" }}
                />
              </td>
              <td className="p-2 border">{qr.title}</td>
              <td className="p-2 border">{qr.type}</td>
              <td className="p-2 border">{qr.created_at}</td>
              <td><button className="btn btn-success py-1 px-1 disabled">Active</button></td>
              
            </tr>
          ))}
          {vqrs.map((qr, index) => (
            <tr key={qr.id}>
              <td className="p-2 border">{index + 1}</td>
              <td className="p-2 border text-center">
                <img
                  src={qr.image}
                  alt="QR"
                  style={{ width: "60px", height: "60px" }}
                />
              </td>
              <td className="p-2 border">{qr.title}</td>
              <td className="p-2 border">{qr.type}</td>
              <td className="p-2 border">{qr.created_at}</td>
              <td><button className="btn btn-success py-1 px-1 disabled">Active</button></td>
              
            </tr>
          ))}
          {uqrs.map((qr, index) => (
            <tr key={qr.id}>
              <td className="p-2 border">{index + 1}</td>
              <td className="p-2 border text-center">
                <img
                  src={qr.image}
                  alt="QR"
                  style={{ width: "60px", height: "60px" }}
                />
              </td>
              <td className="p-2 border">{qr.title}</td>
              <td className="p-2 border">{qr.type}</td>
              <td className="p-2 border">{qr.created_at}</td>
              <td><button className="btn btn-success py-1 px-1 disabled">Active</button></td>
              
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      

    </div>
  )
}