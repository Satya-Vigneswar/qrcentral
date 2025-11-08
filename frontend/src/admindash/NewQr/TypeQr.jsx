import { useState } from "react"
import { NavLink } from "react-router-dom";

export default function TypeQr() {
  const [openStatic, setOpenStatic] = useState(true);
  return (
    <div className="py-3">
      <h3>Select a QR type</h3>
      <div className="mt-3">
        <ul className="list-unstyled">
          <li className="mb-3">
            <div className="nav-item p-2 fw-semibold text-dark d-flex align-items-center cursor-pointer" onClick={() => setOpenStatic(!openStatic)} style={{ cursor: "pointer" }}>
              <i className={`bi ${openStatic ? "bi-caret-down-fill me-2" : "bi-caret-right-fill me-2"}`}></i>
              <div>
                <h5>Static QR</h5>
                <p className="text-secondary">Reprint Required when Updating Content</p>
              </div>
            </div>
            {openStatic && (
              <ul className="list-unstyled ms-4 mt-2">
                <div className="row g-3">
                  <div className="col-12 col-sm-6 col-md-6 col-lg-4">
                    <li>
                      <NavLink
                        to="/admin/dashboard/newqr/content"
                        className={({ isActive }) =>
                          `nav-item rounded text-decoration-none d-block text-dark p-3 shadow-sm ${isActive ? "bg-primary text-white" : "bg-light text-dark"
                          }`
                        }
                        style={{
                          width: "100%",
                          height: "220px",
                          borderRadius: "12px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                        }}
                      >
                       Text
                      </NavLink>
                    </li>
                  </div>

                  <div className="col-12 col-sm-6 col-md-6 col-lg-4">
                    <li>
                      <NavLink
                        to="/admin/dashboard/newqr/content/vcard"
                        className={({ isActive }) =>
                          `nav-item rounded text-decoration-none d-block text-dark p-3 shadow-sm ${isActive ? "bg-primary text-white" : "bg-light text-dark"
                          }`
                        }
                        style={{
                          width: "100%",
                          height: "220px",
                          borderRadius: "12px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                        }}
                      >
                        V Card
                      </NavLink>
                    </li>
                  </div>

                  <div className="col-12 col-sm-6 col-md-6 col-lg-4">
                    <li>
                      <NavLink
                        to="/admin/dashboard/newqr/content/url"
                        className={({ isActive }) =>
                          `nav-item rounded text-decoration-none d-block text-dark p-3 shadow-sm ${isActive ? "bg-primary text-white" : "bg-light text-dark"
                          }`
                        }
                        style={{
                          width: "100%",
                          height: "220px",
                          borderRadius: "12px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                        }}
                      >
                        URL Link
                      </NavLink>
                    </li>
                  </div>

                  {/* <div className="col-12 col-sm-6 col-md-6 col-lg-4">
                    <li>
                      <NavLink
                        to="/admin/dashboard/addpurchase"
                        className={({ isActive }) =>
                          `nav-item rounded text-decoration-none d-block text-dark p-3 shadow-sm ${isActive ? "bg-primary text-white" : "bg-light text-dark"
                          }`
                        }
                        style={{
                          width: "100%",
                          height: "220px",
                          borderRadius: "12px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                        }}
                      >
                        File Upload
                      </NavLink>
                    </li>
                  </div> */}
                </div>
              </ul>
            )}
          </li>
        </ul>
      </div>
    </div>
  )
}