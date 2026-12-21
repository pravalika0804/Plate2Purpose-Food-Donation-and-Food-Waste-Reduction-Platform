import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaBuilding,
  FaAward,
  FaUtensils,
  FaLeaf,
  FaSignOutAlt,
  FaCheck,
  FaEdit
} from "react-icons/fa";
import { getCurrentUser, setCurrentUser, logoutUser, getDonations } from "../utils/storage";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    orgName: "",
    phone: "",
    city: ""
  });
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    const u = getCurrentUser();
    if (!u) {
      navigate("/login");
      return;
    }
    setUser(u);
    setEditForm({
      name: u.name || "",
      orgName: u.orgName || "",
      phone: u.phone || "",
      city: u.city || ""
    });
  }, [navigate]);

  const handleSave = (e) => {
    e.preventDefault();
    const updated = {
      ...user,
      name: editForm.name,
      orgName: editForm.orgName,
      phone: editForm.phone,
      city: editForm.city
    };
    setCurrentUser(updated);
    setUser(updated);
    setIsEditing(false);
    setSaveMessage("Profile updated successfully!");
    setTimeout(() => setSaveMessage(""), 3000);
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  if (!user) return null;

  const donations = getDonations();
  const myDonationCount = donations.filter(
    d => d.donorName === user.name || d.donorName === user.orgName
  ).length;

  return (
    <div className="profile-page">
      <div className="profile-container">
        {saveMessage && (
          <div className="profile-toast">
            <FaCheck /> {saveMessage}
          </div>
        )}

        <div className="profile-header-card">
          <div className="profile-avatar-row">
            <div className="profile-big-avatar">
              <FaUserCircle />
            </div>

            <div className="profile-main-meta">
              <div className="profile-name-row">
                <h2>{user.name}</h2>
                <span className="profile-role-badge">{user.role || "Food Donor"}</span>
              </div>
              <p className="profile-org-text">
                {user.orgName ? `${user.orgName} • ` : ""}Member since {user.joinedDate || "2026"}
              </p>
              <div className="profile-location-chip">
                <FaMapMarkerAlt /> {user.city || "Mumbai"}
              </div>
            </div>

            <div className="profile-top-actions">
              <button
                type="button"
                className="edit-profile-btn"
                onClick={() => setIsEditing(!isEditing)}
              >
                <FaEdit /> {isEditing ? "Cancel" : "Edit Profile"}
              </button>
              <button
                type="button"
                className="profile-logout-btn"
                onClick={handleLogout}
              >
                <FaSignOutAlt /> Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Impact Highlights */}
        <div className="profile-impact-grid">
          <div className="impact-box">
            <div className="impact-icon green-icon">
              <FaUtensils />
            </div>
            <div>
              <h3>{myDonationCount * 35 || 120}+</h3>
              <span>Meals Rescued</span>
            </div>
          </div>

          <div className="impact-box">
            <div className="impact-icon emerald-icon">
              <FaLeaf />
            </div>
            <div>
              <h3>~{Math.round((myDonationCount * 35 || 120) * 1.8)} kg</h3>
              <span>CO2 Footprint Avoided</span>
            </div>
          </div>

          <div className="impact-box">
            <div className="impact-icon gold-icon">
              <FaAward />
            </div>
            <div>
              <h3>Gold Tier</h3>
              <span>Community Hero Status</span>
            </div>
          </div>
        </div>

        {/* Details or Edit Form */}
        <div className="profile-details-card">
          {isEditing ? (
            <form onSubmit={handleSave} className="profile-edit-form">
              <h3>Edit Profile Information</h3>

              <div className="edit-form-grid">
                <div className="form-group-item">
                  <label>Full Name</label>
                  <input
                    type="text"
                    required
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  />
                </div>

                <div className="form-group-item">
                  <label>Organization / Business Name</label>
                  <input
                    type="text"
                    value={editForm.orgName}
                    onChange={(e) => setEditForm({ ...editForm, orgName: e.target.value })}
                  />
                </div>

                <div className="form-group-item">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  />
                </div>

                <div className="form-group-item">
                  <label>City / Hub</label>
                  <input
                    type="text"
                    value={editForm.city}
                    onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                  />
                </div>
              </div>

              <div className="edit-form-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="save-btn">
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-info-grid">
              <div className="info-item">
                <span className="info-label"><FaEnvelope /> Email Address</span>
                <strong>{user.email}</strong>
              </div>

              <div className="info-item">
                <span className="info-label"><FaPhone /> Phone Contact</span>
                <strong>{user.phone || "Not specified"}</strong>
              </div>

              <div className="info-item">
                <span className="info-label"><FaBuilding /> Organization</span>
                <strong>{user.orgName || "Independent Community Member"}</strong>
              </div>

              <div className="info-item">
                <span className="info-label"><FaMapMarkerAlt /> City</span>
                <strong>{user.city || "Mumbai"}</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;

