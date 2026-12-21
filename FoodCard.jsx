import { useState } from "react";
import {
  FaUtensils,
  FaUsers,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCheckCircle,
  FaUserCheck,
  FaInfoCircle,
  FaWhatsapp,
  FaCopy,
  FaShareAlt
} from "react-icons/fa";

function FoodCard({ donation, onClaim, currentUser }) {
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [claimPhone, setClaimPhone] = useState(currentUser?.phone || "");
  const [claimNotes, setClaimNotes] = useState("");
  const [claimedOrg, setClaimedOrg] = useState(currentUser?.orgName || currentUser?.name || "");

  const isAvailable = donation.status === "Available" || !donation.status;

  const handleWhatsAppShare = (e) => {
    e.stopPropagation();
    const appUrl = window.location.origin + "/available-food";
    const text =
      `🍲 *Surplus Food Alert on Plate2Purpose!*\n\n` +
      `*Item:* ${donation.foodName}\n` +
      `*Type:* ${donation.foodType || "Cooked Food"}\n` +
      `*Quantity:* ${donation.quantity}\n` +
      `*Serves:* ~${donation.people} people\n` +
      `*Location:* ${donation.location}\n` +
      `*Expiry:* ${donation.expiryDate}\n` +
      (donation.description ? `*Notes:* ${donation.description}\n\n` : `\n`) +
      `👉 *Claim or View this listing here:*\n${appUrl}`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handleCopyLink = (e) => {
    e.stopPropagation();
    const appUrl = window.location.origin + "/available-food";
    navigator.clipboard.writeText(appUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClaimSubmit = (e) => {
    e.preventDefault();
    if (onClaim) {
      onClaim(donation.id, {
        claimedBy: claimedOrg || "Partner Community Organization",
        claimantPhone: claimPhone,
        pickupNotes: claimNotes
      });
    }
    setShowClaimModal(false);
  };

  return (
    <div className={`food-card ${!isAvailable ? "food-card-claimed" : ""}`}>
      <div className="food-card-top">
        <div className="food-icon">
          <FaUtensils />
        </div>
        <span className={`food-status-badge status-${donation.status?.toLowerCase() || "available"}`}>
          {isAvailable ? "● Available for Pickup" : `✓ Claimed by ${donation.claimedBy || "NGO"}`}
        </span>
      </div>

      <h3 className="food-title">{donation.foodName}</h3>
      <div className="food-meta-row">
        <span className="food-badge-type">{donation.foodType || "Prepared Food"}</span>
        {donation.donorName && (
          <span className="food-donor-tag">by {donation.donorName}</span>
        )}
      </div>

      <div className="food-details">
        <div className="food-detail">
          <FaUtensils />
          <div>
            <span>Quantity</span>
            <strong>{donation.quantity}</strong>
          </div>
        </div>

        <div className="food-detail">
          <FaUsers />
          <div>
            <span>Serves</span>
            <strong>{donation.people} people</strong>
          </div>
        </div>

        <div className="food-detail">
          <FaMapMarkerAlt />
          <div>
            <span>Location</span>
            <strong>{donation.location}</strong>
          </div>
        </div>

        <div className="food-detail">
          <FaCalendarAlt />
          <div>
            <span>Expiry</span>
            <strong className="expiry-highlight">{donation.expiryDate}</strong>
          </div>
        </div>
      </div>

      {donation.description && (
        <p className="food-desc-text">{donation.description}</p>
      )}

      <div className="card-actions-wrapper">
        {isAvailable ? (
          <button
            type="button"
            onClick={() => setShowClaimModal(true)}
            className="claim-action-btn"
          >
            <FaCheckCircle /> CLAIM FOOD
          </button>
        ) : (
          <div className="claimed-banner">
            <FaUserCheck />
            <span>Claimed • Awaiting Pickup</span>
          </div>
        )}

        <div className="card-share-row">
          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="card-whatsapp-btn"
            title="Share this listing directly to WhatsApp"
          >
            <FaWhatsapp /> Share on WhatsApp
          </button>
          <button
            type="button"
            onClick={handleCopyLink}
            className="card-copy-btn"
            title="Copy link to clipboard"
          >
            <FaCopy /> {copied ? "Copied!" : "Copy Link"}
          </button>
        </div>
      </div>

      {/* Claim Modal */}
      {showClaimModal && (
        <div className="modal-overlay" onClick={() => setShowClaimModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Claim Food Donation</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setShowClaimModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-summary">
              <strong>{donation.foodName}</strong>
              <p>{donation.quantity} • Feeds ~{donation.people} people</p>
              <small><FaMapMarkerAlt /> {donation.location}</small>
            </div>

            <form onSubmit={handleClaimSubmit} className="claim-modal-form">
              <div className="form-field">
                <label>Organization / Volunteer Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Robin Hood Army / Shelter Care"
                  value={claimedOrg}
                  onChange={(e) => setClaimedOrg(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label>Contact Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={claimPhone}
                  onChange={(e) => setClaimPhone(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label>Estimated Pickup Time & Notes</label>
                <input
                  type="text"
                  placeholder="e.g. Volunteer arriving in 45 mins with vehicle"
                  value={claimNotes}
                  onChange={(e) => setClaimNotes(e.target.value)}
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowClaimModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="confirm-claim-btn">
                  Confirm & Claim Food
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default FoodCard;

