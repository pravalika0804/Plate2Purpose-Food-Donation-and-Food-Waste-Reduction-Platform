import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaUtensils,
  FaHandsHelping,
  FaUsers,
  FaBuilding,
  FaCheckCircle,
  FaClock,
  FaMapMarkerAlt,
  FaPlusCircle,
  FaLeaf,
  FaExclamationCircle,
  FaChartLine,
  FaRegCheckCircle,
  FaDownload,
  FaCloud
} from "react-icons/fa";
import { getCurrentUser, getDonations, getFoodRequests, getNGOs, updateDonationStatus, exportDataToJsonFile } from "../utils/storage";
import { isCloudConfigured } from "../services/firebase";
import StatCard from "../components/StatCard";

function Dashboard() {
  const [currentUser, setCurrentUser] = useState(null);
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [ngos, setNgos] = useState([]);
  const [activeTab, setActiveTab] = useState("all-donations");
  const [notification, setNotification] = useState("");

  const refreshData = () => {
    setCurrentUser(getCurrentUser());
    setDonations(getDonations());
    setRequests(getFoodRequests());
    setNgos(getNGOs());
  };

  useEffect(() => {
    refreshData();
  }, []);

  const totalPeopleServed = donations.reduce((sum, d) => sum + (parseInt(d.people) || 0), 0);
  const availableCount = donations.filter(d => d.status === "Available").length;
  const claimedCount = donations.filter(d => d.status === "Claimed").length;

  const handleStatusChange = (id, newStatus) => {
    updateDonationStatus(id, newStatus);
    refreshData();
    setNotification(`Donation marked as ${newStatus}!`);
    setTimeout(() => setNotification(""), 3000);
  };

  // Filter donations for current user
  const myDonations = donations.filter(d => {
    if (!currentUser) return false;
    return (
      d.donorName === currentUser.name ||
      d.donorName === currentUser.orgName ||
      d.claimedBy === currentUser.name ||
      d.claimedBy === currentUser.orgName
    );
  });

  return (
    <div className="dashboard-page">
      {/* Top Welcome Bar */}
      <div className="dashboard-header-banner">
        <div className="dashboard-welcome">
          <div className="welcome-tag">
            <FaLeaf /> PLATFORM DASHBOARD
          </div>
          <h1>
            Welcome back, <span>{currentUser?.name || "Community Partner"}</span>!
          </h1>
          <p>
            {currentUser?.orgName ? `${currentUser.orgName} • ` : ""}
            Role: <span className="role-tag-pill">{currentUser?.role || "Food Donor"}</span> •
            Location: {currentUser?.city || "Mumbai"}
          </p>
        </div>

        <div className="dashboard-header-actions">
          <button
            type="button"
            className="dash-action-btn export-json"
            onClick={exportDataToJsonFile}
            title="Download full database as JSON file"
          >
            <FaDownload /> Export JSON
          </button>
          <Link to="/donate" className="dash-action-btn primary">
            <FaPlusCircle /> Donate Food
          </Link>
          <Link to="/available-food" className="dash-action-btn secondary">
            <FaUtensils /> Browse Food
          </Link>
        </div>
      </div>

      {/* Cloud & Local Data Indicator */}
      <div className="data-storage-badge-bar">
        <div className="storage-badge-info">
          <FaCloud className={isCloudConfigured ? "cloud-icon-active" : "cloud-icon-standby"} />
          <span>
            <strong>Data Storage:</strong> {isCloudConfigured ? "Connected to Cloud Database (Firebase)" : "Local Storage Active (Ready for Cloud Sync via .env)"}
          </span>
        </div>
        <button
          type="button"
          onClick={exportDataToJsonFile}
          className="download-json-chip"
        >
          <FaDownload /> Download donations.json backup
        </button>
      </div>

      {notification && (
        <div className="dashboard-toast">
          <FaCheckCircle /> {notification}
        </div>
      )}

      {/* KPI Stats Grid */}
      <div className="dashboard-stats-grid">
        <StatCard
          icon={<FaUtensils />}
          title="Total Rescued Listings"
          value={donations.length}
          subtitle={`${availableCount} Available Now`}
          trend="+18% this week"
          color="green"
        />

        <StatCard
          icon={<FaUsers />}
          title="Estimated People Nourished"
          value={`${totalPeopleServed}+`}
          subtitle="Direct community impact"
          trend="Target: 5,000"
          color="emerald"
        />

        <StatCard
          icon={<FaBuilding />}
          title="Verified NGO Partners"
          value={ngos.length}
          subtitle="Operating in 4 cities"
          trend="100% active"
          color="blue"
        />

        <StatCard
          icon={<FaLeaf />}
          title="CO2 Offset (Estimated)"
          value={`${Math.round(totalPeopleServed * 1.8)} kg`}
          subtitle="Landfill greenhouse avoided"
          trend="Eco Impact"
          color="leaf"
        />
      </div>

      {/* Main Dashboard Workspace */}
      <div className="dashboard-workspace">
        {/* Navigation Tabs */}
        <div className="dashboard-tabs">
          <button
            type="button"
            className={`dash-tab-btn ${activeTab === "all-donations" ? "active" : ""}`}
            onClick={() => setActiveTab("all-donations")}
          >
            All Food Donations ({donations.length})
          </button>

          <button
            type="button"
            className={`dash-tab-btn ${activeTab === "my-activity" ? "active" : ""}`}
            onClick={() => setActiveTab("my-activity")}
          >
            My Activity ({myDonations.length})
          </button>

          <button
            type="button"
            className={`dash-tab-btn ${activeTab === "requests" ? "active" : ""}`}
            onClick={() => setActiveTab("requests")}
          >
            Community Requests ({requests.length})
          </button>

          <button
            type="button"
            className={`dash-tab-btn ${activeTab === "ngos" ? "active" : ""}`}
            onClick={() => setActiveTab("ngos")}
          >
            Partner Network ({ngos.length})
          </button>
        </div>

        {/* Tab 1: All Donations */}
        {activeTab === "all-donations" && (
          <div className="dash-table-card">
            <div className="dash-card-header">
              <div>
                <h3>Active Food Donations Feed</h3>
                <p>Live stream of food donations posted across your region</p>
              </div>
              <Link to="/available-food" className="view-all-link">
                View in Grid →
              </Link>
            </div>

            <div className="table-responsive">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Food Item</th>
                    <th>Type</th>
                    <th>Quantity / Serves</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <strong>{item.foodName}</strong>
                        <div className="table-subtext">By {item.donorName || "Anonymous"}</div>
                      </td>
                      <td>
                        <span className="table-badge type-badge">{item.foodType}</span>
                      </td>
                      <td>
                        {item.quantity} (~{item.people} people)
                      </td>
                      <td>
                        <span className="location-cell">
                          <FaMapMarkerAlt /> {item.location}
                        </span>
                      </td>
                      <td>
                        <span className={`status-pill ${item.status?.toLowerCase() || "available"}`}>
                          {item.status || "Available"}
                        </span>
                      </td>
                      <td>
                        <div className="table-row-actions">
                          {item.status === "Available" ? (
                            <Link to="/available-food" className="table-btn-claim">
                              Claim
                            </Link>
                          ) : (
                            <button
                              type="button"
                              className="table-btn-mark"
                              onClick={() => handleStatusChange(item.id, "Delivered")}
                            >
                              <FaRegCheckCircle /> Delivered
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: My Activity */}
        {activeTab === "my-activity" && (
          <div className="dash-table-card">
            <div className="dash-card-header">
              <div>
                <h3>My Contributions & Claims</h3>
                <p>Donations and pickups associated with your account</p>
              </div>
            </div>

            {myDonations.length === 0 ? (
              <div className="empty-dash-state">
                <FaUtensils className="empty-icon" />
                <h4>No activity on this account yet</h4>
                <p>Post your first food donation or claim available food to see records here.</p>
                <Link to="/donate" className="dash-action-btn primary">
                  Post a Donation Now
                </Link>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>Item Name</th>
                      <th>Quantity</th>
                      <th>Current Status</th>
                      <th>Date</th>
                      <th>Status Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myDonations.map((item) => (
                      <tr key={item.id}>
                        <td><strong>{item.foodName}</strong></td>
                        <td>{item.quantity} (~{item.people} people)</td>
                        <td>
                          <span className={`status-pill ${item.status?.toLowerCase() || "available"}`}>
                            {item.status}
                          </span>
                        </td>
                        <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                        <td>
                          {item.status !== "Delivered" ? (
                            <button
                              type="button"
                              className="table-btn-mark"
                              onClick={() => handleStatusChange(item.id, "Delivered")}
                            >
                              Mark as Delivered
                            </button>
                          ) : (
                            <span className="completed-check">✓ Completed</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Community Requests */}
        {activeTab === "requests" && (
          <div className="dash-table-card">
            <div className="dash-card-header">
              <div>
                <h3>Food Requests from Shelters & Families</h3>
                <p>Help fulfill immediate requirements posted by verified community members</p>
              </div>
              <Link to="/request" className="view-all-link">
                + Submit New Request
              </Link>
            </div>

            <div className="requests-cards-grid">
              {requests.map((req) => (
                <div className="request-dashboard-card" key={req.id}>
                  <div className="req-card-top">
                    <span className="req-status-badge">● Needs Support</span>
                    <small>{new Date(req.createdAt).toLocaleDateString()}</small>
                  </div>
                  <h4>{req.foodNeeded}</h4>
                  <p className="req-card-sub">
                    <strong>Quantity:</strong> {req.quantity} • Feeds ~{req.people} people
                  </p>
                  <p className="req-card-location">
                    <FaMapMarkerAlt /> {req.location}
                  </p>
                  {req.reason && <p className="req-reason-quote">"{req.reason}"</p>}
                  <div className="req-card-footer">
                    <span>Contact: {req.phone || "On Request"}</span>
                    <Link to="/donate" className="fulfill-btn">
                      Fulfill with Donation
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: NGO Partners */}
        {activeTab === "ngos" && (
          <div className="dash-table-card">
            <div className="dash-card-header">
              <div>
                <h3>Verified NGO & Food Bank Network</h3>
                <p>Organizations actively receiving surplus food</p>
              </div>
              <Link to="/ngos" className="view-all-link">
                View Full NGO Directory →
              </Link>
            </div>

            <div className="dash-ngo-grid">
              {ngos.map((ngo) => (
                <div className="dash-ngo-card" key={ngo.id}>
                  <div className="ngo-header-line">
                    <h4>{ngo.name}</h4>
                    <span className="verified-pill">✓ Verified</span>
                  </div>
                  <p className="ngo-sub-line">{ngo.category} • {ngo.city}</p>
                  <div className="ngo-detail-row">
                    <span>Capacity: <strong>{ngo.capacity}</strong></span>
                    <span>Served: <strong>{ngo.mealsServed}</strong></span>
                  </div>
                  <p className="ngo-desc-brief">{ngo.description}</p>
                  <div className="ngo-card-action">
                    <a href={`tel:${ngo.phone}`} className="ngo-call-btn">
                      📞 {ngo.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
