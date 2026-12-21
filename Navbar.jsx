import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaLeaf, FaUserCircle, FaSignOutAlt, FaBars, FaTimes, FaHandsHelping, FaTachometerAlt } from "react-icons/fa";
import { getCurrentUser, logoutUser } from "../utils/storage";

function Navbar() {
  const [currentUser, setCurrentUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      setCurrentUser(getCurrentUser());
    };

    checkAuth();
    window.addEventListener("authChange", checkAuth);
    return () => window.removeEventListener("authChange", checkAuth);
  }, []);

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    setMobileMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <nav className="main-navbar">
      <Link to="/" className="navbar-brand" onClick={closeMenu}>
        <FaLeaf />
        <span>plate<strong>2</strong>purpose</span>
      </Link>

      <button
        type="button"
        className="mobile-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle navigation"
      >
        {mobileMenuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <div className={`navbar-links ${mobileMenuOpen ? "open" : ""}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/available-food" onClick={closeMenu}>Available Food</Link>
        <Link to="/donate" onClick={closeMenu}>Donate Food</Link>
        <Link to="/request" onClick={closeMenu}>Request Food</Link>
        <Link to="/ngos" onClick={closeMenu}>Nearby NGOs</Link>

        {currentUser ? (
          <div className="navbar-user-section">
            <Link to="/dashboard" className="nav-dashboard-link" onClick={closeMenu}>
              <FaTachometerAlt /> Dashboard
            </Link>
            <Link to="/profile" className="nav-user-pill" onClick={closeMenu}>
              <FaUserCircle />
              <span className="user-pill-name">{currentUser.name || currentUser.email}</span>
              <span className="user-pill-role">{currentUser.role || "Member"}</span>
            </Link>
            <button type="button" onClick={handleLogout} className="navbar-logout-btn" title="Sign Out">
              <FaSignOutAlt />
            </button>
          </div>
        ) : (
          <div className="navbar-auth-links">
            <Link to="/login" className="navbar-login-link" onClick={closeMenu}>
              Login
            </Link>
            <Link to="/register" className="navbar-register-btn" onClick={closeMenu}>
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
