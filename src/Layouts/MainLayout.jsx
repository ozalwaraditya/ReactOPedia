import { Link, NavLink, useNavigate } from "react-router-dom";
import reactLogo from "../assets/react.svg";
import { logout, getState, hasRoles } from "../Utility/authUtility";
import { useEffect } from "react";

function MainLayout() {
  const { isAuthenticated, currentUser } = getState();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {}, []);

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <img src={reactLogo} alt="" />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink to="/contacts" className="nav-link" href="#">
                  Contact
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/products" className="nav-link" href="#">
                  Products
                </NavLink>
              </li>
              {isAuthenticated && hasRoles("admin") && (
                <li className="nav-item">
                  <NavLink to="/admin" className="nav-link" href="#">
                    Admin
                  </NavLink>
                </li>
              )}
              {isAuthenticated && hasRoles("customer") && (
                <li className="nav-item">
                  <NavLink to="/customer" className="nav-link" href="#">
                    Customer
                  </NavLink>
                </li>
              )}
              {/* 
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Dropdown
                </a>

                <ul className="dropdown-menu">
                  <li>
                    <a className="dropdown-item" href="#">
                      Action
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Another action
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Something else here
                    </a>
                  </li>
                </ul>
              </li> */}
            </ul>
            <div className="d-flex align-items-center gap-2">
              {!isAuthenticated ? (
                <NavLink className="btn btn-primary" to="/login">
                  Login
                </NavLink>
              ) : (
                <>
                  <span className="me-2 text-secondary small d-flex align-items-center ">
                    <i className="bi bi-person-circle me-1">
                      Hello, {currentUser?.name}
                    </i>
                  </span>
                  <button
                    onClick={handleLogout}
                    className="btn btn-outline-danger"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default MainLayout;
