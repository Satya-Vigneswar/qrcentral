import { Routes, Route, useNavigate, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import Text from "./Content/Text";
import VCard from "./Content/VCard";
import Url from "./Content/Url";


export default function Content() {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  
  return (
    <div className="py-3 max-w-md mx-auto text-center">
      <h3 className="text-xl font-semibold mb-3">Complete the content of the QR</h3>
        
      <main>
        <Routes>
          <Route index element={<Text />} />
          <Route path="vcard" element={<VCard />} />
          <Route path="url" element={<Url />} />
        </Routes>
      </main>
    </div>
  );
}
