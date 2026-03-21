import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/BookTable.css";

const BookTable = () => {
  const [guests, setGuests] = useState(2);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    location: "",
    fullName: "",
    phone: "",
    date: "",
    time: "",
    occasion: "",
    specialRequests: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      console.log("Token from localStorage:", token);

      if (!token) {
        alert("Please login first.");
        return;
      }

      const response = await fetch(
        `${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/booking/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            guests,
          }),
        }
      );

      console.log("Response status:", response.status);

      const data = await response.json();

      console.log("Response data:", data);

      if (response.ok) {
        alert("Reservation Confirmed ✨");
        setFormData({
          location: "",
          fullName: "",
          phone: "",
          date: "",
          time: "",
          occasion: "",
          specialRequests: "",
        });
        setGuests(2);
      } else if (response.status === 401) {
        alert("Session expired. Please log out and log in again.");
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        setIsLoggedIn(false);
        navigate("/");
      } else {
        alert(data.message || data.error || "Something went wrong");
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert("Server error: " + error.message);
    }
  };

  return (
    <div className="booking-page">

      {/* LEFT */}
      <section className="booking-experience">
        <span className="booking-eyebrow">RestoCabana</span>

        <h1 className="booking-title">
          Reserve <br /> Your Table
        </h1>

        <p className="booking-intro">
          An intimate dining experience curated with precision,
          elegance, and attention to every detail.
        </p>

        <div className="booking-notes">
          <p>• Fine dining · Curated menus · Signature hospitality</p>
          <p>• Smart casual dress code</p>
          <p>• Reservations recommended</p>
        </div>
      </section>

      {/* CENTER FORM */}
      <section className="booking-form-wrap">
        <form className="booking-form" onSubmit={handleSubmit}>
          <h2 className="form-title">Reservation Details</h2>

          {!isLoggedIn && (
            <div style={{
              padding: "12px",
              marginBottom: "20px",
              backgroundColor: "#fff3cd",
              borderRadius: "8px",
              color: "#856404",
              border: "1px solid #ffeaa7"
            }}>
              ⚠️ Please log in first to make a reservation
            </div>
          )}

          {/* LOCATION */}
          <div className="form-group">
            <label>Select Location</label>
            <select
  name="location"
  value={formData.location}
  onChange={handleChange}
  required
>
  <option value="">Choose a location</option>

  <option value="Kochi">The Malabar Harbor</option>
<option value="Munnar">Highland Spice Pavilion</option>
<option value="Kovalam">The Arabian Coast Deck</option>
<option value="Wayanad">Rainforest Spice Estate</option>
<option value="Bangalore">The Spice Capital Atrium</option>
<option value="Mumbai">The Malabar Skyline</option>
</select>
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Time</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Guests</label>
            <div className="guest-control">
              <button
                type="button"
                onClick={() => setGuests(Math.max(1, guests - 1))}
              >
                −
              </button>
              <span>{guests}</span>
              <button
                type="button"
                onClick={() => setGuests(guests + 1)}
              >
                +
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Occasion (optional)</label>
            <input
              type="text"
              name="occasion"
              value={formData.occasion}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Special Requests</label>
            <textarea
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="booking-submit">
            Confirm Reservation
          </button>
        </form>
      </section>

      {/* RIGHT */}
      <section className="booking-visual">
        <div className="booking-visual-overlay" />
        <div className="booking-visual-text">
          <p>
            Evenings at RestoCabana are defined by warm light,
            thoughtful service, and dishes crafted to be remembered.
          </p>
        </div>
      </section>
    </div>
  );
};

export default BookTable;
