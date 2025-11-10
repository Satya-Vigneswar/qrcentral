import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function VCard() {
  // const [text, setText] = useState("");
  const [form,setForm] = useState({title:"",name:"",surname:"",type:"vcard",
    phone:"",email:"",personalwebsite:"",
    street:"",housenumber:"",postalcode:"",city:"",state:"",country:"",
    company:"",jobtitle:""
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

  // Check form fields
//   const formElement = e.target;
//   if (!formElement.checkValidity()) {
//     formElement.reportValidity();
//     return;
//   }

  try {
    const res = await fetch("http://localhost:8000/qrgenerate/qr/generate-vcard/", {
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
            
            <h5><i className="bi bi-info-circle select-item p-1 text-primary"></i>Basic Information</h5>
            <p className="text-secondary">Add Essential Information</p>
            
           <section className="row g-3">

                <div className="text-start ps-4 pb-0"><p className="text-primary fw-bold"><span className="text-danger">*</span>About You</p></div>

                    <div className="col-12 col-md-6"><input name="name" type="text" value={form.name} onChange={handleChange} placeholder="Enter Name"
                    className="form-control border rounded w-full p-2 m-3" required/><br/></div>

                    <div className="col-12 col-md-6"><input name="surname" type="text" value={form.surname} onChange={handleChange} placeholder="Enter Surname"
                    className="form-control border rounded w-full p-2 m-3"required /><br/></div>

                <div className="text-start ps-4 pb-0"><p className="text-primary fw-bold"><span className="text-danger">*</span>Contact Info</p></div>

                    <div className="col-12 col-md-6"><input name="phone" type="number" value={form.phone} onChange={handleChange} placeholder="Phone Number"
                    className="form-control border rounded w-full p-2 m-3" required/><br/></div>

                    <div className="col-12 col-md-6"><input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email"
                    className="form-control border rounded w-full p-2 m-3" required/><br/></div>

                    <div className="col-12 col-md-12"><input name="personalwebsite" type="url" value={form.personalwebsite} onChange={handleChange} placeholder="Personal Website"
                    className="form-control border rounded w-full p-2 m-3" required/><br/></div>

                <div className="text-start ps-4 pb-0"><p className="text-primary fw-bold">Location</p></div>

                    <div className="col-12 col-md-12"><input name="street" type="text" value={form.street} onChange={handleChange} placeholder="Street"
                    className="form-control border rounded w-full p-2 m-3" /><br/></div>

                    <div className="col-12 col-md-6"><input name="housenumber" type="number" value={form.housenumber} onChange={handleChange} placeholder="housenumber"
                    className="form-control border rounded w-full p-2 m-3" /><br/></div>

                    <div className="col-12 col-md-6"><input name="postalcode" type="number" value={form.postalcode} onChange={handleChange} placeholder="Postal Code"
                    className="form-control border rounded w-full p-2 m-3" /><br/></div>

                    <div className="col-12 col-md-6"><input name="city" type="text" value={form.city} onChange={handleChange} placeholder="City"
                    className="form-control border rounded w-full p-2 m-3" /><br/></div>

                    <div className="col-12 col-md-6"><input name="state" type="text" value={form.state} onChange={handleChange} placeholder="State"
                    className="form-control border rounded w-full p-2 m-3" /><br/></div>

                    <div className="col-12 col-md-12"><input name="country" type="text" value={form.country} onChange={handleChange} placeholder="Country"
                    className="form-control border rounded w-full p-2 m-3" /><br/></div>

                <div className="text-start ps-4 pb-0"><p className="text-primary fw-bold">Company</p></div>

                   <div className="col-12 col-md-6"><input name="company" type="text" value={form.company} onChange={handleChange} placeholder="Company"
                    className="form-control border rounded w-full p-2 m-3" /><br/></div>

                    <div className="col-12 col-md-6"><input name="jobtitle" type="text" value={form.jobtitle} onChange={handleChange} placeholder="Job Title"
                    className="form-control border rounded w-full p-2 m-3" /><br/></div>

           </section>

        </div>
            <button type="submit" className="btn btn-success fw-semibold rounded-3 px-4 py-2">
              Generate
            </button>
      </form>
    </div>
  );
}
