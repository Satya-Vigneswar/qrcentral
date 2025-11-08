import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HelloWorld from "./HelloWorld";
import AdminRegister from "./Register/AdminRegister";
import AdminLogin from "./Register/AdminLogin";
import AdminDashboard from "./admindash/AdminDashboard";
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <Router>
      <Routes>
        {/* <Route path="" element={<HelloWorld/>}/> */}
        <Route path="/" element={<AdminRegister />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard/*" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
