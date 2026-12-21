import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaBuilding, FaPhone, FaMapMarkerAlt, FaEnvelope, FaUserPlus, FaHandsHelping, FaUtensils, FaUserFriends } from "react-icons/fa";
import { registerUser } from "../utils/storage";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    orgName: "",
    email: "",
    phone: "",
    city: "",
    role: "Donor",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRoleSelect = (role) => {
    setFormData(prev => ({ ...prev, role }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.name || !formData.email || !formData.password || !formData.city) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      registerUser({
        name: formData.name,
        orgName: formData.orgName,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        role: formData.role,
        password: formData.password
      });

      setSuccess("Account created successfully! Redirecting to dashboard...");
      setTimeout(() => {
        navigate("/dashboard");
      }, 900);
    } catch (err) {
      setError(err.message || "Failed to create account.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card register-card-wide">
        <div className="auth-icon-header">
          <div className="auth-icon-circle">
            <FaUserPlus />
          </div>
          <h1>Join plate2purpose</h1>
          <p className="auth-subtitle">
            Connect surplus food with communities in need. Select your account type to get started.
          </p>
        </div>

        {/* Role Selector Pills */}
        <div className="role-selector-grid">
          <button
            type="button"
            className={`role-card-btn ${formData.role === "Donor" ? "active" : ""}`}
            onClick={() => handleRoleSelect("Donor")}
          >
            <div className="role-btn-icon"><FaUtensils /></div>
            <strong>Food Donor</strong>
            <span>Restaurant, Caterer, Household</span>
          </button>

          <button
            type="button"
            className={`role-card-btn ${formData.role === "NGO" ? "active" : ""}`}
            onClick={() => handleRoleSelect("NGO")}
          >
            <div className="role-btn-icon"><FaHandsHelping /></div>
            <strong>NGO / Shelter</strong>
            <span>Charity, Food Bank, Volunteer</span>
          </button>

          <button
            type="button"
            className={`role-card-btn ${formData.role === "Recipient" ? "active" : ""}`}
            onClick={() => handleRoleSelect("Recipient")}
          >
            <div className="role-btn-icon"><FaUserFriends /></div>
            <strong>Recipient</strong>
            <span>Community member or group in need</span>
          </button>
        </div>

        {error && <div className="auth-message-box error-box">{error}</div>}
        {success && <div className="auth-message-box success-box">{success}</div>}

        <form onSubmit={handleSubmit} className="auth-form-grid">
          <div className="form-group-item">
            <label>Full Name *</label>
            <div className="auth-input-wrapper">
              <FaUser />
              <input
                type="text"
                name="name"
                required
                placeholder="e.g. Aarav Sharma"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group-item">
            <label>Organization / Business Name {formData.role !== "Recipient" ? "(Optional)" : ""}</label>
            <div className="auth-input-wrapper">
              <FaBuilding />
              <input
                type="text"
                name="orgName"
                placeholder={formData.role === "Donor" ? "e.g. Spice Route Bistro" : "e.g. Hope Relief Foundation"}
                value={formData.orgName}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group-item">
            <label>Email Address *</label>
            <div className="auth-input-wrapper">
              <FaEnvelope />
              <input
                type="email"
                name="email"
                required
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group-item">
            <label>Contact Phone Number</label>
            <div className="auth-input-wrapper">
              <FaPhone />
              <input
                type="tel"
                name="phone"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group-item">
            <label>City / Location *</label>
            <div className="auth-input-wrapper">
              <FaMapMarkerAlt />
              <input
                type="text"
                name="city"
                required
                placeholder="e.g. Mumbai, Maharashtra"
                value={formData.city}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group-item">
            <label>Password (min 6 characters) *</label>
            <div className="auth-input-wrapper">
              <FaLock />
              <input
                type="password"
                name="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group-item">
            <label>Confirm Password *</label>
            <div className="auth-input-wrapper">
              <FaLock />
              <input
                type="password"
                name="confirmPassword"
                required
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-submit-full">
            <button type="submit" className="auth-submit-btn">
              CREATE {formData.role.toUpperCase()} ACCOUNT
            </button>
          </div>
        </form>

        <div className="auth-footer-links">
          <p>
            Already have an account? <Link to="/login">Sign in here</Link>
          </p>
          <Link to="/" className="auth-back-home">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;

