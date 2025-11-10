import { Routes, Route, useNavigate, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import TypeQr from "./TypeQr";
import Content from "./Content";
import QrDesign from "./QrDesign";

export default function NewQr() {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  // Define your steps in order
  const steps = [
    "/admin/dashboard/newqr",
    "/admin/dashboard/newqr/content",
    "/admin/dashboard/newqr/qrdesign"
  ];

  // Find current step index
  const currentStep = steps.indexOf(location.pathname);

  // Handle Next and Back
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      navigate(steps[currentStep + 1]);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      navigate(steps[currentStep - 1]);
    }
  };

  return (
    <div>
      <nav className="navbar border-bottom p-0">
        <div>
          <ul className="d-flex list-unstyled">
            <li className="me-3">
              <NavLink
                to="/admin/dashboard/newqr"
                className={({ isActive }) =>
                  `d-flex align-items-center py-2 px-2 rounded text-decoration-none fw-semibold ${
                    isActive ? "select-item text-primary" : "text-dark"
                  }`
                }
                title={isOpen ? "" : "Type of QR code"}
              >
                <i class="bi bi-1-circle me-2"></i> {isOpen && "Type of QR code"}
              </NavLink>
            </li>
            <li className="me-3">
              <NavLink
                to="/admin/dashboard/newqr/content"
                className={({ isActive }) =>
                  `nav-item d-flex align-items-center py-2 px-2 rounded text-decoration-none fw-semibold ${
                    isActive ? "select-item text-primary" : "text-dark"
                  }`
                }
                title={isOpen ? "" : "Content"}
              >
                <i class="bi bi-2-circle me-2"></i>
                {isOpen && "Content"}
              </NavLink>
            </li>
            <li className="me-3">
              <NavLink
                to="/admin/dashboard/newqr/qrdesign"
                className={({ isActive }) =>
                  `nav-item d-flex align-items-center py-2 px-2 rounded text-decoration-none fw-semibold ${
                    isActive ? "select-item text-primary" : "text-dark"
                  }`
                }
                title={isOpen ? "" : "QR Preview"}
              >
                <i class="bi bi-3-circle me-2"></i>
                {isOpen && "QR Preview"}
              </NavLink>
            </li>
          </ul>
        </div>
        <div>
          <button
            className="btn btn-light py-1 px-4 rounded-4 me-3 mb-2"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            <i class="bi-arrow-left me-2"></i>Back
          </button>
          <button
            className="btn btn-light py-1 px-4 rounded-4 me-3 mb-2"
            onClick={handleNext}
            disabled={currentStep === steps.length - 1}
          >
            Next<i class="bi-arrow-right ms-2"></i>
          </button>
        </div>
      </nav>

      <main>
        <Routes>
          <Route index element={<TypeQr />} />
          <Route path="content/*" element={<Content />} />
          <Route path="qrdesign" element={<QrDesign />} />
        </Routes>
      </main>
    </div>
  );
}
