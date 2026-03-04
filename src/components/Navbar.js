import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Login from "./Login";
import Registration from "./Registration";
import "../Styles/Navbar.css";

const Navbar = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null);

  const navigate = useNavigate();

  // ✅ Central auth check
  const checkAuth = () => {
    const token = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");

    if (token) {
      setIsLoggedIn(true);
      setRole(storedRole);
    } else {
      setIsLoggedIn(false);
      setRole(null);
    }
  };

  // ✅ Run on mount
  useEffect(() => {
    checkAuth();

    const handleStorageChange = () => {
      checkAuth();
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    checkAuth();
    navigate("/");
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg luxury-navbar fixed-top">
        <div className="container-fluid px-5 h-100">

          {/* BRAND */}
          <Link className="navbar-brand luxury-brand" to="/">
            <span className="brand-main">RestoCabana</span>
            <span className="brand-sub">FINE DINING EST. 1998</span>
          </Link>

          <button
            className="navbar-toggler luxury-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse h-100" id="navbarNav">

            {/* CENTER NAV LINKS */}
            <ul className="navbar-nav mx-auto luxury-links">

              <li className="nav-item">
                <Link className="nav-link" to="/">HOME</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/locations">LOCATIONS</Link>
              </li>

              {/* Show only if logged in */}
              {isLoggedIn && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/reservations">
                      RESERVATIONS
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/track-orders">
                      TRACK ORDER
                    </Link>
                  </li>
                </>
              )}

              {/* Admin only */}
              {isLoggedIn && role === "admin" && (
                <li className="nav-item">
                  <Link className="nav-link" to="/admin-dashboard">
                    ADMIN
                  </Link>
                </li>
              )}
            </ul>

            {/* RIGHT SIDE AUTH */}
            <div className="luxury-actions">
              {isLoggedIn ? (
                <div className="d-flex align-items-center">

                  <Link to="/profile" className="profile-container">
                    <div className="avatar-ring">
                      <img
                        src="https://ui-avatars.com/api/?background=101010&color=d4af37&bold=true&name=User"
                        alt="Profile"
                        className="navbar-profile-img"
                      />
                    </div>
                    <span className="luxury-profile-text">
                      PROFILE
                    </span>
                  </Link>

                  <span className="auth-divider-pipe">|</span>

                  <button
                    className="logout-text-btn"
                    onClick={handleLogout}
                  >
                    LOGOUT
                  </button>
                </div>
              ) : (
                <div className="d-flex align-items-center">
                  <button
                    className="luxury-btn-minimal"
                    onClick={() => setShowLogin(true)}
                  >
                    LOGIN
                  </button>

                  <span className="auth-divider-pipe">|</span>

                  <button
                    className="luxury-btn-minimal"
                    onClick={() => setShowRegister(true)}
                  >
                    REGISTER
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </nav>

      {/* LOGIN MODAL */}
      {showLogin && (
        <Login
          onClose={() => {
            setShowLogin(false);
            checkAuth(); // re-check after login
          }}
          onSwitchToRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      )}

      {/* REGISTER MODAL */}
      {showRegister && (
        <Registration
          onClose={() => setShowRegister(false)}
          onSwitchToLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      )}
    </>
  );
};

export default Navbar;