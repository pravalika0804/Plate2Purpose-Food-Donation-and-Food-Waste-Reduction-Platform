import { Link } from "react-router-dom";
import { FaLeaf, FaHeart, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaUtensils, FaHandsHelping, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="platform-footer">
      <div className="footer-container">
        <div className="footer-col footer-about">
          <Link to="/" className="footer-logo">
            <FaLeaf />
            <span>plate<strong>2</strong>purpose</span>
          </Link>
          <p className="footer-tagline">
            Bridging surplus food with community hunger. We empower donors,
            restaurants, and verified NGOs to reduce food waste and feed people in need.
          </p>
          <div className="footer-stats-pill">
            <FaHandsHelping />
            <span>Over <strong>2,500+ Meals Rescued</strong> This Month</span>
          </div>
        </div>

        <div className="footer-col">
          <h4>Platform</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/available-food">Available Food Listings</Link></li>
            <li><Link to="/donate">Donate Surplus Food</Link></li>
            <li><Link to="/request">Request Food Aid</Link></li>
            <li><Link to="/ngos">Verified NGO Directory</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Account & Community</h4>
          <ul>
            <li><Link to="/dashboard">Platform Dashboard</Link></li>
            <li><Link to="/login">Sign In</Link></li>
            <li><Link to="/register">Register as Donor / NGO</Link></li>
            <li><Link to="/profile">My Impact Profile</Link></li>
          </ul>
        </div>

        <div className="footer-col footer-contact">
          <h4>Connect With Us</h4>
          <p><FaMapMarkerAlt /> Mumbai, Delhi & Bangalore Hubs</p>
          <p><FaPhoneAlt /> +91 98765 43210 (Helpline)</p>
          <p><FaEnvelope /> support@plate2purpose.org</p>
          <a
            href={`https://api.whatsapp.com/send?text=${encodeURIComponent("🌱 Join Plate2Purpose - Food Waste Reduction & Rescue Platform: " + (typeof window !== "undefined" ? window.location.origin : ""))}`}
            target="_blank"
            rel="noreferrer"
            className="footer-whatsapp-btn"
            title="Share platform on WhatsApp"
          >
            <FaWhatsapp /> Share on WhatsApp
          </a>
          <div className="footer-emergency-note">
            <span>Immediate food rescue emergency? Reach our 24/7 hotline.</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>
            © {new Date().getFullYear()} plate2purpose Platform. Built with <FaHeart className="heart-icon" /> to end hunger & food waste.
          </p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <span>•</span>
            <a href="#terms">Terms of Service</a>
            <span>•</span>
            <a href="#safety">Food Safety Guidelines</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

