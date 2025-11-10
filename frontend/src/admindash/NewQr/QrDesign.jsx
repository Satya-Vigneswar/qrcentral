import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function QrDesign() {
  const savedQr = localStorage.getItem("qrImage");
  const savedForm = JSON.parse(localStorage.getItem("qrData")); 
  const navigate = useNavigate();


  //keep it for future use
  // const handleSave = async () => {
  //   const res = await fetch("http://localhost:8000/qrgenerate/qr/save-qr/", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({
  //       // title: savedForm.title,
  //       // text: savedForm.text,
  //       // type: savedForm.type,
  //       type: savedForm.type,
  //       data: savedForm,
  //       qr: savedQr,
  //     }),
  //   });

  //   const data = await res.json();
  //   console.log(data);
  //   alert("QR saved successfully");
  //   navigate("/admin/dashboard")
  // };

  
  const handleSave = async () => {

  let endpoint = "http://localhost:8000/qrgenerate/qr/save-qr/";
  let bodyData;
  if(savedForm.type === "Text"){
   bodyData = {
    title: savedForm.title,
    text: savedForm.text,
    type: savedForm.type,
    qr: savedQr,
  };
  }

   else if(savedForm.type === "vcard") {
    bodyData = {
      title:savedForm.title,
      name: savedForm.name,
      surname: savedForm.surname,
      phone: savedForm.phone,
      email:savedForm.email,
      personalwebsite:savedForm.personalwebsite,
      street:savedForm.street,
      housenumber:savedForm.housenumber,
      postalcode:savedForm.postalcode,
      city:savedForm.city,
      state:savedForm.state,
      country:savedForm.country,
      company:savedForm.company,
      jobtitle:savedForm.jobtitle,
      type: savedForm.type,
      qr: savedQr,
      
    };
  } else if (savedForm.type === "url") {
    bodyData = {
      url: savedForm.url,
      title: savedForm.title,
      type: savedForm.type,
      qr: savedQr,
    };
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bodyData),
  });

  const data = await res.json();
  console.log(data);
  alert("QR saved successfully");
  navigate("/admin/dashboard");
};


  return (
    <div>
      <h2>QR Preview</h2>
      {savedQr && <img src={savedQr} alt="Generated QR" />}
      <button onClick={handleSave}>Save</button>
    </div>
  );
}
