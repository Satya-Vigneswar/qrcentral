import { useEffect, useState } from "react";
import { Routes, Route, useNavigate, NavLink } from "react-router-dom";
import Myqrcodes from "./Myqrcodes";
import Profile from "./Profile";

import Stats from "./stats";
import Templates from "./Templates";
import Settings from "./Settings";
import Users from "./Users";

import SecurityHistory from "./SecurityHistory";
import Contact from "./Contact";
import NewQr from "./NewQr/NewQr";
// import { fetchWithAuth } from "../services/Api";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true); // sidebar toggle
  const API_BASE = `http://127.0.0.1:8000`;

  // computed widths so main and sidebar always match
  const SIDEBAR_OPEN_PX = 250;
  const SIDEBAR_COLLAPSED_PX = 80;
  const sidebarWidth = isOpen ? SIDEBAR_OPEN_PX : SIDEBAR_COLLAPSED_PX;

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handlelogout = () => {
    localStorage.removeItem("admintoken");
    sessionStorage.clear();
    navigate('/admin/login/');
  };

  return (
    <div>
      {/* Sidebar */}
      <div
        className="offcanvas offcanvas-start show"
        id="offcanvas"
        aria-labelledby="offcanvasLabel"
        style={{
          position: "fixed",
          top: 0, // touches very top now
          left: 0,
          height: "100%",
          borderRight: "1px solid #ddd",
          width: `${sidebarWidth}px`, // dynamic width
          visibility: "visible",
          transform: "none",
          zIndex: 1500,
          transition: "width 0.25s ease",
          overflow: "hidden",
          backgroundColor: "#fff",
        }}
      >
        {/* Header: logo + toggle */}
        <div
          className="d-flex align-items-center justify-content-between border-bottom px-3 py-2 bg-light"
          style={{ height: "56px" }} // same as navbar height so it aligns
        >
          <div className="d-flex align-items-center">
            
            {isOpen && (
              <div className="d-flex align-items-center">
                <img
                  src="/qr-code.png"
                  alt="Logo"
                  style={{
                    width: "40px",
                    height: "40px",
                    marginRight: 10,
                  }}
                />
                <h5 className="fw-bold text-primary mb-0">QRCentral</h5>
              </div>
            )}

          </div>

          <button
            onClick={toggleSidebar}
            className="btn btn-sm btn-outline-primary"
            style={{
              width: 36,
              height: 36,
              padding: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
            }}
            aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
          >
            <i className={`bi ${isOpen ? "bi bi-list" : "bi bi-list"}`}></i>
          </button>
        </div>

        {/* Body */}
        <div className="offcanvas-body" style={{ padding: "10px 8px" }}>
          <ul className="list-unstyled"
          style={{
              display: "flex",
              flexDirection: "column",
              alignItems: isOpen ? "stretch" : "center",
              textAlign: isOpen ? "left" : "center",
            }}>
            
             <li className="mb-2">
                <NavLink to="/admin/dashboard/newqr"
                  className={({ isActive }) =>
                    `nav-item d-flex align-items-center  py-2 px-2 rounded text-decoration-none fw-semibold ${isActive ? "select-item text-primary" : "text-dark"
                    }`
                  }
                  title={isOpen ? "" : "New QR"}
                  aria-label="New QR"
                ><i class="bi bi-plus-circle me-2"></i>
                {isOpen && "New QR"}
                </NavLink>
              </li>

            <li className="mb-2">
              <NavLink to="/admin/dashboard" className={({ isActive }) =>
                  `d-flex align-items-center py-2 px-2 rounded text-decoration-none fw-semibold ${
                    isActive ? "select-item text-primary" : "text-dark"
                  }`
                } title={isOpen ? "" : "My QR Codes"} // tooltip when collapsed 
                ><i class="bi bi-qr-code me-2"></i> {isOpen && "My QR Codes"}
              </NavLink>
            </li>

            {/* Example of category with hover border kept */}
            {/* <li className="mb-2">
              <NavLink
                to="/admin/dashboard/categories"
                className={({ isActive }) =>
                  `d-flex align-items-center py-2 px-2 rounded text-decoration-none fw-semibold ${
                    isActive ? "bg-primary text-white" : "text-dark"
                  }`
                }
                onMouseEnter={(e) => (e.currentTarget.style.border = "2px solid #0d6efd")}
                onMouseLeave={(e) => (e.currentTarget.style.border = "none")}
                title={isOpen ? "" : "Categories"}
              >
                <i className="bi bi-tags me-2"></i>
                {isOpen && "Categories"}
              </NavLink>
            </li> */}

            <li className="mb-2">
                <NavLink to="/admin/dashboard/stats"
                  className={({ isActive }) =>
                    `nav-item d-flex align-items-center py-2 px-2 rounded text-decoration-none fw-semibold ${isActive ? "select-item text-primary" : "text-dark"
                    }`
                  }
                  title={isOpen ? "" : "Stats"}
                  aria-label="Stats"
                ><i class="bi bi-bar-chart me-2"></i> 
                {isOpen && "Stats"}
                </NavLink>
              </li>

              {/* <li className="mb-2">
                <NavLink to="/admin/dashboard/templates"
                  className={({ isActive }) =>
                    `nav-item d-flex align-items-center py-2 px-2 rounded text-decoration-none fw-semibold ${isActive ? "select-item text-primary" : "text-dark"
                    }`
                  }
                  title={isOpen ? "" : "Templates"}
                  aria-label="Templates"
                ><i class="bi bi-layout-text-window me-2"></i>
                {isOpen && "Templates"}
                </NavLink>
              </li> */}

              <li className="mb-2">
                <NavLink to="/admin/dashboard/settings"
                  className={({ isActive }) =>
                    `nav-item d-flex align-items-center py-2 px-2 rounded text-decoration-none fw-semibold ${isActive ? "select-item text-primary" : "text-dark"
                    }`
                  }
                  title={isOpen ? "" : "Settings"}
                  aria-label="Settings"
                ><i class="bi bi-gear me-2"></i>
                {isOpen && "Settings"}
                </NavLink>
              </li>

              <li className="mb-2 border-bottom">
                <NavLink to="/admin/dashboard/users"
                  className={({ isActive }) =>
                    ` nav-item d-flex align-items-center mb-3 py-2 px-2 rounded text-decoration-none fw-semibold ${isActive ? "select-item text-primary" : "text-dark"
                    }`
                  }
                  title={isOpen ? "" : "Users"}
                  aria-label="Users"
                ><i class="bi bi-people-fill me-2"></i>
                {isOpen && "Users"}
                </NavLink>
              </li>

              {/* <li className="mb-2">
                <NavLink to="/admin/dashboard/securityhistory"
                  className={({ isActive }) =>
                    `nav-item d-flex align-items-center py-2 px-2 rounded text-decoration-none fw-semibold ${isActive ? "select-item text-primary" : "text-dark"
                    }`
                  }
                  title={isOpen ? "" : "SecurityHistory"}
                  aria-label="SecurityHistory"
                >
                {isOpen && "SecurityHistory"}
                </NavLink>
              </li> */}

              <li className="mb-2">
                <NavLink to="/admin/dashboard/contact"
                  className={({ isActive }) =>
                    `nav-item d-flex align-items-center py-2 px-2 rounded text-decoration-none fw-semibold ${isActive ? "select-item text-primary" : "text-dark"
                    }`
                  }
                  title={isOpen ? "" : "Contact"}
                  aria-label="Contact"
                >
                {isOpen && "Contact"}
                </NavLink>
              </li>


            {/* keep the rest of your menu logic; when you render text use ` {isOpen && 'Text'}` and add title attr for collapsed tooltips */}
            {/* ... other menu items unchanged except text conditional rendering ... */}
          </ul>
        </div>
      </div>

      {/* Overlay for small & medium screens (optional: only show via CSS when needed) */}
      <div
        className={`overlay ${isOpen ? "show" : ""}`}
        onClick={() => setIsOpen(false)}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.3)",
          zIndex: 1000,
          display: "none", // control via CSS media queries / .show class
        }}
      ></div>

      {/* Main Content */}
      <main
        style={{
          marginTop: "0", // below navbar
          marginLeft: `${sidebarWidth}px`, // <- key fix: match collapsed width so content never covered
          transition: "margin-left 0.25s ease, width 0.25s ease",
          padding: "20px",
        }}
      >
        {/* Nested routes */}
        <Routes>
          <Route index element={<Myqrcodes />} />
          <Route path="profile" element={<Profile/>}/>
          <Route path="newqr/*" element={<NewQr/>}/>
          
          <Route path="stats" element={<Stats/>}/>
          <Route path="templates" element={<Templates/>}/>
          <Route path="settings" element={<Settings/>}/>
          <Route path="users" element={<Users/>}/>
          <Route path="securityhistory" element={<SecurityHistory/>}/>
          <Route path="contact" element={<Contact/>}/>
        </Routes>
      </main>
    </div>
  );
}
