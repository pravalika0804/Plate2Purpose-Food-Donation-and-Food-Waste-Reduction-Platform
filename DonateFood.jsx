import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaUtensils, FaMapMarkerAlt, FaCheckCircle, FaHandsHelping, FaTachometerAlt } from "react-icons/fa";
import { saveDonation, getCurrentUser } from "../utils/storage";

function DonateFood() {
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    foodName: "",
    foodType: "Cooked Food",
    quantity: "",
    people: "",
    expiryDate: "",
    location: "",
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

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Check required fields
    if (
      !formData.foodName ||
      !formData.quantity ||
      !formData.people ||
      !formData.expiryDate ||
      !formData.location
    ) {
      setMessage("Please fill in all required fields.");
      setIsSuccess(false);
      return;
    }

    // Save to storage
    saveDonation({
      foodName: formData.foodName,
      foodType: formData.foodType,
      quantity: formData.quantity,
      people: formData.people,
      expiryDate: formData.expiryDate,
      location: formData.location,
      description: formData.description,
      donorName: currentUser?.orgName || currentUser?.name || "Community Food Donor",
      donorContact: currentUser?.phone || "+91 98765 43210"
    });

    // Show success message
    setMessage("Food donation posted successfully! It is now live for NGOs to rescue.");
    setIsSuccess(true);

    // Clear form
    setFormData({
      foodName: "",
      foodType: "Cooked Food",
      quantity: "",
      people: "",
      expiryDate: "",
      location: currentUser?.city || "",
      description: ""
    });
  };


  return (

    <div className="donate-page">

      {/* PAGE HEADER */}

      <div className="donate-header">

        <div className="donate-header-content">

          <span>
            FOOD DONATION
          </span>

          <h1>
            Share Food.
            <br />
            <strong>Serve Purpose.</strong>
          </h1>

          <p>
            Have extra food? Share it with someone
            who needs it instead of letting it go to waste.
          </p>

        </div>

      </div>


      {/* FORM SECTION */}

      <section className="donate-section">

        <div className="donate-form-container">


          {/* FORM TITLE */}

          <div className="form-title">

            <div className="form-icon">
              <FaUtensils />
            </div>

            <div>

              <h2>
                Donate Food
              </h2>

              <p>
                Enter the details of the food you want to donate.
              </p>

            </div>

          </div>


          {/* SUCCESS / ERROR MESSAGE */}
          {message && (
            <div
              className={
                isSuccess
                  ? "success-message"
                  : "error-message"
              }
            >
              {isSuccess && <FaCheckCircle />}
              <div className="success-content-wrapper">
                <span>{message}</span>
                {isSuccess && (
                  <div className="success-action-btns">
                    <Link to="/available-food" className="success-link-btn">
                      <FaUtensils /> View in Available Food
                    </Link>
                    <Link to="/dashboard" className="success-link-btn secondary">
                      <FaTachometerAlt /> My Dashboard
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}


          {/* FORM */}

          <form onSubmit={handleSubmit}>


            {/* FOOD NAME */}

            <div className="form-group">

              <label>
                Food Name <span>*</span>
              </label>

              <input
                type="text"
                name="foodName"
                value={formData.foodName}
                onChange={handleChange}
                placeholder="Example: Vegetable Rice"
              />

            </div>


            {/* FOOD TYPE */}

            <div className="form-group">

              <label>
                Food Type <span>*</span>
              </label>

              <select
                name="foodType"
                value={formData.foodType}
                onChange={handleChange}
              >

                <option>
                  Cooked Food
                </option>

                <option>
                  Groceries
                </option>

                <option>
                  Fruits & Vegetables
                </option>

                <option>
                  Bakery Items
                </option>

                <option>
                  Packaged Food
                </option>

                <option>
                  Other
                </option>

              </select>

            </div>


            {/* QUANTITY + PEOPLE */}

            <div className="form-row">

              <div className="form-group">

                <label>
                  Quantity <span>*</span>
                </label>

                <input
                  type="text"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="Example: 10 kg"
                />

              </div>


              <div className="form-group">

                <label>
                  Number of People <span>*</span>
                </label>

                <input
                  type="number"
                  name="people"
                  value={formData.people}
                  onChange={handleChange}
                  placeholder="Example: 30"
                  min="1"
                />

              </div>

            </div>


            {/* EXPIRY DATE */}

            <div className="form-group">

              <label>
                Expiry / Best Before <span>*</span>
              </label>

              <input
                type="date"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
              />

            </div>


            {/* LOCATION */}

            <div className="form-group">

              <label>
                Pickup Location <span>*</span>
              </label>

              <div className="input-with-icon">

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


            {/* DESCRIPTION */}

            <div className="form-group">

              <label>
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Add any additional information about the food..."
                rows="5"
              />

            </div>


            {/* SUBMIT */}

            <button
              type="submit"
              className="post-donation-btn"
            >

              <FaUtensils />

              POST DONATION

            </button>


          </form>

        </div>

      </section>

    </div>

  );

}

export default DonateFood;