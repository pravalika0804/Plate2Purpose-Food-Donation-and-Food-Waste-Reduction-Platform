import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaUtensils, FaSearch, FaCheckCircle, FaPlusCircle, FaFilter, FaWhatsapp } from "react-icons/fa";
import { getDonations, claimDonation, getCurrentUser } from "../utils/storage";
import FoodCard from "../components/FoodCard";

function AvailableFood() {
  const [donations, setDonations] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [toastMessage, setToastMessage] = useState("");

  const handleShareFeedWhatsApp = () => {
    const appUrl = window.location.origin + "/available-food";
    const text =
      `🌱 *Plate2Purpose - Surplus Food Rescue Alert!*\n\n` +
      `Check out ${availableCount} surplus food donation(s) ready for pickup right now.\n\n` +
      `👉 View available food & claim for your shelter/NGO:\n${appUrl}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
  };

  const refreshDonations = () => {
    setDonations(getDonations());
    setCurrentUser(getCurrentUser());
  };

  useEffect(() => {
    refreshDonations();
  }, []);

  const handleClaim = (donationId, claimData) => {
    claimDonation(donationId, claimData);
    refreshDonations();
    setToastMessage("Food successfully claimed! Pickup coordination dispatched.");
    setTimeout(() => setToastMessage(""), 4000);
  };

  const categories = ["All", "Cooked Food", "Bakery", "Fresh Produce", "Groceries"];

  const filteredDonations = donations.filter(item => {
    const matchesSearch =
      item.foodName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesType = selectedType === "All" || item.foodType === selectedType;
    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Available" && (item.status === "Available" || !item.status)) ||
      (statusFilter === "Claimed" && item.status === "Claimed");

    return matchesSearch && matchesType && matchesStatus;
  });

  const availableCount = donations.filter(d => d.status === "Available" || !d.status).length;

  return (
    <div className="available-food-page">
      {/* Header */}
      <div className="available-food-header">
        <div className="available-food-header-content">
          <span>REAL-TIME FOOD RESCUE FEED</span>
          <h1>
            Food Available.
            <br />
            <strong>People Supported.</strong>
          </h1>
          <p>
            Browse fresh, surplus food donations available right now for pickup by
            NGOs, community shelters, and volunteers.
          </p>

          <div className="available-header-actions">
            <Link to="/donate" className="header-donate-btn">
              <FaPlusCircle /> Donate Surplus Food
            </Link>
            <Link to="/request" className="header-request-btn">
              Post Food Request
            </Link>
            <button
              type="button"
              onClick={handleShareFeedWhatsApp}
              className="header-whatsapp-btn"
              title="Share current available food listings on WhatsApp"
            >
              <FaWhatsapp /> Share Feed on WhatsApp
            </button>
          </div>
        </div>
      </div>

      {toastMessage && (
        <div className="claim-toast-banner">
          <FaCheckCircle /> {toastMessage}
        </div>
      )}

      {/* Main Content Area */}
      <section className="food-list-section">
        <div className="food-list-container">
          {/* Controls: Search & Filters */}
          <div className="available-food-toolbar">
            <div className="search-bar-wrapper">
              <FaSearch />
              <input
                type="text"
                placeholder="Search by food name, locality (e.g. Bandra, Indiranagar)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <div className="category-pills">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`cat-pill ${selectedType === cat ? "active" : ""}`}
                    onClick={() => setSelectedType(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="status-selector">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="status-dropdown"
                >
                  <option value="All">All Listings</option>
                  <option value="Available">Available Now</option>
                  <option value="Claimed">Claimed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section Stats & Counter */}
          <div className="food-list-title">
            <div>
              <h2>Surplus Food Listings</h2>
              <p>Showing {filteredDonations.length} of {donations.length} items</p>
            </div>
            <div className="food-count">
              {availableCount} Available to Claim
            </div>
          </div>

          {/* Grid of Food Items */}
          {filteredDonations.length === 0 ? (
            <div className="no-food">
              <div className="no-food-icon">
                <FaUtensils />
              </div>
              <h3>No Food Matches Found</h3>
              <p>
                Try clearing your search terms or be the first hero to donate food today!
              </p>
              <div className="no-food-actions">
                <button
                  type="button"
                  className="reset-filters-btn"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedType("All");
                    setStatusFilter("All");
                  }}
                >
                  Clear Filters
                </button>
                <Link to="/donate" className="donate-now-btn">
                  DONATE FOOD
                </Link>
              </div>
            </div>
          ) : (
            <div className="food-grid">
              {filteredDonations.map((donation) => (
                <FoodCard
                  key={donation.id}
                  donation={donation}
                  onClaim={handleClaim}
                  currentUser={currentUser}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default AvailableFood;