import { Link } from "react-router-dom";
import {
  FaUtensils,
  FaMapMarkerAlt,
  FaHandshake,
  FaChartLine,
  FaBell,
  FaRecycle,
  FaWhatsapp
} from "react-icons/fa";

function Home() {
  return (
    <div className="home">

      {/* ================= HERO SECTION ================= */}

      <section className="home-hero">

        <div className="hero-content">

          <div className="hero-tag">
            🌱 FOOD WASTE REDUCTION PLATFORM
          </div>

          <h1>
            Share Food.
            <br />
            <span>Serve Purpose.</span>
          </h1>

          <p>
            A smart platform connecting food donors
            with people and organizations in need.
          </p>

          <div className="hero-buttons">
            <Link
              to="/donate"
              className="primary-button"
            >
              <FaUtensils />
              Donate Food
            </Link>

            <Link
              to="/request"
              className="secondary-button"
            >
              Request Food
            </Link>

            <button
              type="button"
              className="whatsapp-hero-button"
              onClick={() => {
                const text = `🌱 *Join Plate2Purpose - The Food Waste Reduction & Rescue Platform!*\n\nConnect food donors with verified local NGOs & shelters to fight hunger.\n\n👉 Visit the platform:\n${window.location.origin}`;
                window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
              }}
              title="Share Plate2Purpose platform on WhatsApp"
            >
              <FaWhatsapp /> Share on WhatsApp
            </button>
          </div>

        </div>


        {/* FOOD VISUAL */}

        <div className="hero-visual">

          <div className="food-circle">
            🥦
          </div>

          <div className="floating-food food-one">
            🍅
          </div>

          <div className="floating-food food-two">
            🥕
          </div>

          <div className="floating-food food-three">
            🍎
          </div>

          <div className="floating-food food-four">
            🥬
          </div>

        </div>

      </section>


      {/* ================= FEATURES ================= */}

      <section className="features">

        <div className="section-heading">

          <span>OUR FEATURES</span>

          <h2>
            Everything You Need to Share Food
          </h2>

          <p>
            Our platform makes food donation simple,
            efficient and meaningful.
          </p>

        </div>


        <div className="feature-grid">

          {/* FEATURE 1 */}

          <div className="feature-card">

            <div className="feature-icon">
              <FaUtensils />
            </div>

            <h3>
              Food Donation
            </h3>

            <p>
              Donate extra food and help someone
              who needs it.
            </p>

          </div>


          {/* FEATURE 2 */}

          <div className="feature-card">

            <div className="feature-icon">
              <FaMapMarkerAlt />
            </div>

            <h3>
              Nearby NGOs
            </h3>

            <p>
              Find nearby NGOs and food banks
              that accept donations.
            </p>

          </div>


          {/* FEATURE 3 */}

          <div className="feature-card">

            <div className="feature-icon">
              <FaHandshake />
            </div>

            <h3>
              Smart Matching
            </h3>

            <p>
              Connect available food with people
              and organizations in need.
            </p>

          </div>


          {/* FEATURE 4 */}

          <div className="feature-card">

            <div className="feature-icon">
              <FaChartLine />
            </div>

            <h3>
              Impact Tracking
            </h3>

            <p>
              Track donations, meals saved and
              people helped.
            </p>

          </div>


          {/* FEATURE 5 */}

          <div className="feature-card">

            <div className="feature-icon">
              <FaBell />
            </div>

            <h3>
              Notifications
            </h3>

            <p>
              Get updates about requests,
              donations and food pickups.
            </p>

          </div>


          {/* FEATURE 6 */}

          <div className="feature-card">

            <div className="feature-icon">
              <FaRecycle />
            </div>

            <h3>
              Food Waste Reduction
            </h3>

            <p>
              Reduce food waste and contribute
              to a sustainable future.
            </p>

          </div>

        </div>

      </section>


      {/* ================= IMPACT STATISTICS ================= */}

      <section className="impact">

        <div className="section-heading impact-heading">

          <span>OUR IMPACT</span>

          <h2>
            Together We Make a Difference
          </h2>

          <p>
            These numbers represent the impact
            our platform can create.
          </p>

        </div>


        <div className="stats-grid">

          {/* STAT 1 */}

          <div className="stat-card">

            <h3>
              1,250+
            </h3>

            <p>
              Meals Saved
            </p>

          </div>


          {/* STAT 2 */}

          <div className="stat-card">

            <h3>
              450+
            </h3>

            <p>
              Donations
            </p>

          </div>


          {/* STAT 3 */}

          <div className="stat-card">

            <h3>
              320+
            </h3>

            <p>
              People Helped
            </p>

          </div>


          {/* STAT 4 */}

          <div className="stat-card">

            <h3>
              25+
            </h3>

            <p>
              NGOs Connected
            </p>

          </div>

        </div>

      </section>


      {/* ================= CALL TO ACTION ================= */}

      <section className="home-cta">

        <div>

          <h2>
            Have Extra Food?
          </h2>

          <p>
            Don't waste it. Share it with someone
            who needs it.
          </p>

        </div>

        <Link
          to="/donate"
          className="primary-button"
        >
          Donate Food
        </Link>

      </section>


    </div>
  );
}

export default Home;