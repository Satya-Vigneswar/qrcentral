import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Text() {
  // const [text, setText] = useState("");
  const [form,setForm] = useState({title:"",text:"",type:"Text"});
  const [qrImage, setQrImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:8000/qrgenerate/qr/generate-qr/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),   
    });

    if (res.ok) {
      const data = await res.json();
      const qrImage = `data:image/png;base64,${data.qr}`;

      // store QR + form data
      localStorage.setItem("qrImage", qrImage);
      localStorage.setItem("qrData", JSON.stringify(form));

      navigate("/admin/dashboard/newqr/qrdesign");
    } else {
      alert("Failed to generate");
    }
  } catch (err) {
    console.log(err);
    alert("Error generating QR Code");
  }
};

  function handleChange(e){
  setForm({ ...form, [e.target.name]: e.target.value });
}


  return (
    <div className="max-w-md mx-auto text-center">
      <form onSubmit={handleSubmit} className="space-y-3">
       <div className="card p-4 m-2 shadow">
            <input name="title" value={form.title} onChange={handleChange} placeholder="Name of the QR Code..."
            className="form-control border rounded w-full p-2 m-3" required/>
       </div>
       
       <div className="card p-4 m-2 shadow">
            
            <h5><i class="bi bi-info-circle select-item p-1 text-primary"></i>Basic Information</h5>
            <p className="text-secondary">Add Essential Information</p>
            <div className="text-start ps-4 pb-0"><p className="text-secondary">Type any message containing numbers and symbols upto 255 charcters</p></div>

            <input name="text" value={form.text} onChange={handleChange} placeholder="Enter Some Text..."
            className="form-control border rounded w-full p-2 m-3" required/><br/>
        </div>

            <button type="submit" className="btn btn-success fw-semibold rounded-3 px-4 py-2">
              Generate
            </button>
      </form>

      {/* {qrImage && (
        <div className="mt-4">
          <img src={qrImage} alt="Generated QR" className="mx-auto" />
        </div>
      )} */}
    </div>
  );
}
