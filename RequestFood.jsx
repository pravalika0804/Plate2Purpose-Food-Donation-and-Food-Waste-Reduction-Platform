import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaHandHoldingHeart,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaTachometerAlt
} from "react-icons/fa";
import { saveFoodRequest, getCurrentUser } from "../utils/storage";

function RequestFood() {
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    foodNeeded: "",
    quantity: "",
    people: "",
    location: "",
    reason: "",
    description: ""
  });

  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setCurrentUser(user);
      if (user.city) {
        setFormData(prev => ({ ...prev, location: user.city }));
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.foodNeeded ||
      !formData.quantity ||
      !formData.people ||
      !formData.location
    ) {
      setMessage("Please fill in all required fields.");
      setIsSuccess(false);
      return;
    }

    saveFoodRequest({
      foodNeeded: formData.foodNeeded,
      quantity: formData.quantity,
      people: formData.people,
      location: formData.location,
      reason: formData.reason,
      description: formData.description,
      requesterName: currentUser?.orgName || currentUser?.name || "Community Member",
      phone: currentUser?.phone || "+91 98000 12345"
    });

    setMessage("Food request submitted successfully! Donors and NGOs have been notified.");
    setIsSuccess(true);

    setFormData({
      foodNeeded: "",
      quantity: "",
      people: "",
      location: currentUser?.city || "",
      reason: "",
      description: ""
    });
  };

  return (
    <div className="request-page">

      <div className="request-header">
        <div className="request-header-content">

          <span>FOOD REQUEST</span>

          <h1>
            Request Food.
            <br />
            <strong>Receive Support.</strong>
          </h1>

          <p>
            Need food support? Submit your request
            and connect with available food donations.
          </p>

        </div>
      </div>

      <section className="request-section">

        <div className="request-form-container">

          <div className="request-form-title">

            <div className="request-form-icon">
              <FaHandHoldingHeart />
            </div>

            <div>
              <h2>Request Food</h2>
              <p>
                Tell us what food you need.
              </p>
            </div>

          </div>

          {message && (
            <div
              className={
                message.includes("successfully")
                  ? "request-success-message"
                  : "request-error-message"
              }
            >
              {message.includes("successfully") && (
                <FaCheckCircle />
              )}

              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="request-form-group">
              <label>
                Food Needed <span>*</span>
              </label>

              <input
                type="text"
                name="foodNeeded"
                value={formData.foodNeeded}
                onChange={handleChange}
                placeholder="Example: Cooked Rice"
              />
            </div>

            <div className="request-form-group">
              <label>
                Quantity Required <span>*</span>
              </label>

              <input
                type="text"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Example: 5 kg"
              />
            </div>

            <div className="request-form-group">
              <label>
                Number of People <span>*</span>
              </label>

              <input
                type="number"
                name="people"
                value={formData.people}
                onChange={handleChange}
                placeholder="Example: 20"
                min="1"
              />
            </div>

            <div className="request-form-group">
              <label>
                Location <span>*</span>
              </label>

              <div className="request-input-with-icon">

                <FaMapMarkerAlt />

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Example: Hyderabad"
                />

              </div>
            </div>

            <div className="request-form-group">
              <label>Reason</label>

              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                placeholder="Tell us why food is needed..."
                rows="4"
              />
            </div>

            <div className="request-form-group">
              <label>Description</label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Add any additional information..."
                rows="5"
              />
            </div>

            <button
              type="submit"
              className="submit-request-btn"
            >
              <FaHandHoldingHeart />
              SUBMIT REQUEST
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}

export default RequestFood;