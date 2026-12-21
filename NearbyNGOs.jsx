import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaBuilding,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaCheckCircle,
  FaSearch,
  FaHandsHelping,
  FaUtensils,
  FaClock,
  FaUsers
} from "react-icons/fa";
import { getNGOs } from "../utils/storage";

function NearbyNGOs() {
  const [ngos, setNgos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [contactModalNgo, setContactModalNgo] = useState(null);
  const [partnerMessage, setPartnerMessage] = useState("");
  const [modalSuccess, setModalSuccess] = useState(false);

  useEffect(() => {
    setNgos(getNGOs());
  }, []);

  const cities = ["All", ...Array.from(new Set(ngos.map(n => n.city)))];
  const categories = ["All", ...Array.from(new Set(ngos.map(n => n.category)))];

  const filteredNgos = ngos.filter(ngo => {
    const matchesSearch =
      ngo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ngo.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ngo.address.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCity = selectedCity === "All" || ngo.city === selectedCity;
    const matchesCategory = selectedCategory === "All" || ngo.category === selectedCategory;

    return matchesSearch && matchesCity && matchesCategory;
  });

  const handlePartnerSubmit = (e) => {
    e.preventDefault();
    setModalSuccess(true);
    setTimeout(() => {
      setModalSuccess(false);
      setContactModalNgo(null);
      setPartnerMessage("");
    }, 1800);
  };

  return (
    <div className="ngos-page">
      {/* Page Header */}
      <div className="ngos-hero-header">
        <div className="ngos-hero-content">
          <span className="hero-badge">🤝 VERIFIED PARTNERS</span>
          <h1>
            Nearby NGOs & <strong>Food Banks</strong>
          </h1>
          <p>
            Connect directly with verified NGOs, shelters, and community kitchens ready
            to collect surplus food and distribute it immediately to families in need.
          </p>
        </div>
      </div>

      <div className="ngos-container">
        {/* Search & Filter Toolbar */}
        <div className="ngos-filter-bar">
          <div className="search-input-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search NGOs by name, keyword, or area..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-dropdowns">
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="filter-select"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city === "All" ? "All Cities" : `📍 ${city}`}
                </option>
              ))}
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* NGO Directory Grid */}
        <div className="ngos-grid">
          {filteredNgos.length === 0 ? (
            <div className="no-ngos-found">
              <FaHandsHelping className="empty-ngo-icon" />
              <h3>No NGOs found matching your filter</h3>
              <p>Try resetting the search filters or view all partners.</p>
              <button
                type="button"
                className="reset-filters-btn"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCity("All");
                  setSelectedCategory("All");
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredNgos.map((ngo) => (
              <div className="ngo-card" key={ngo.id}>
                <div className="ngo-card-header">
                  <div className="ngo-avatar">
                    <FaHandsHelping />
                  </div>
                  <div>
                    <div className="ngo-title-row">
                      <h3>{ngo.name}</h3>
                      {ngo.verified && (
                        <span className="verified-tag" title="Verified NGO Partner">
                          <FaCheckCircle /> Verified
                        </span>
                      )}
                    </div>
                    <span className="ngo-category-pill">{ngo.category}</span>
                  </div>
                </div>

                <p className="ngo-description">{ngo.description}</p>

                <div className="ngo-stats-ribbon">
                  <div className="ngo-stat-item">
                    <FaUsers />
                    <div>
                      <span>Daily Capacity</span>
                      <strong>{ngo.capacity}</strong>
                    </div>
                  </div>
                  <div className="ngo-stat-item">
                    <FaUtensils />
                    <div>
                      <span>Meals Rescued</span>
                      <strong>{ngo.mealsServed}</strong>
                    </div>
                  </div>
                </div>

                <div className="ngo-contact-details">
                  <div className="contact-line">
                    <FaMapMarkerAlt />
                    <span>{ngo.address}, {ngo.city}</span>
                  </div>
                  <div className="contact-line">
                    <FaClock />
                    <span>{ngo.timing}</span>
                  </div>
                  <div className="contact-line">
                    <FaPhoneAlt />
                    <span>{ngo.phone} (Contact: {ngo.contactPerson})</span>
                  </div>
                  <div className="contact-line">
                    <FaEnvelope />
                    <span>{ngo.email}</span>
                  </div>
                </div>

                <div className="ngo-card-actions">
                  <a href={`tel:${ngo.phone}`} className="ngo-call-button">
                    <FaPhoneAlt /> Call Pickup
                  </a>
                  <button
                    type="button"
                    className="ngo-partner-button"
                    onClick={() => setContactModalNgo(ngo)}
                  >
                    Request Food Pickup
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Call to action for new NGOs */}
        <div className="ngo-join-banner">
          <div className="ngo-join-content">
            <h3>Are You a Registered NGO or Food Bank?</h3>
            <p>
              Join the plate2purpose network to receive automated food donation alerts in your
              area and expand your community reach.
            </p>
          </div>
          <Link to="/register" className="ngo-join-btn">
            Register Your Organization
          </Link>
        </div>
      </div>

      {/* Pickup Request Modal */}
      {contactModalNgo && (
        <div className="modal-overlay" onClick={() => setContactModalNgo(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Connect with {contactModalNgo.name}</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setContactModalNgo(null)}
              >
                ✕
              </button>
            </div>

            {modalSuccess ? (
              <div className="modal-success-state">
                <FaCheckCircle className="big-check" />
                <h4>Pickup Request Dispatched!</h4>
                <p>The volunteer coordinator will contact you shortly to confirm logistics.</p>
              </div>
            ) : (
              <form onSubmit={handlePartnerSubmit} className="claim-modal-form">
                <p className="modal-lead">
                  Notify {contactModalNgo.contactPerson} regarding your surplus food donation:
                </p>

                <div className="form-field">
                  <label>Your Name / Business</label>
                  <input type="text" required placeholder="e.g. Green Leaf Hotel" />
                </div>

                <div className="form-field">
                  <label>Your Phone Number</label>
                  <input type="tel" required placeholder="+91 98765 43210" />
                </div>

                <div className="form-field">
                  <label>Surplus Food Details & Pickup Address</label>
                  <textarea
                    rows="3"
                    required
                    placeholder="Describe the food type, approx servings, and your address..."
                    value={partnerMessage}
                    onChange={(e) => setPartnerMessage(e.target.value)}
                  ></textarea>
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setContactModalNgo(null)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="confirm-claim-btn">
                    Dispatch Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NearbyNGOs;

