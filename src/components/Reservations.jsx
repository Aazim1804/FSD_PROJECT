import { useEffect, useState } from "react";
import "../Styles/Reservations.css";
import kochi from "../images/kochi.jpg";
import munnar from "../images/munnar.jpg";
import kovalam from "../images/kovalam.jpg";
import wayanad from "../images/wayanad.jpg";
import bangalore from "../images/bangalore.jpg";
import mumbai from "../images/mumbai.jpg";

export default function Reservations() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const getLocationImage = (location) => {
  const images = {
    kochi: kochi,
    munnar: munnar,
    kovalam: kovalam,
    wayanad: wayanad,
    bangalore: bangalore,
    mumbai: mumbai,
  };

  return images[location?.toLowerCase()] || kochi;
};

  useEffect(() => {
    const fetchBookings = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(
          `${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/booking/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();
        setBookings(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  return (
    <div className="reservations-page">
      <h2 className="reservation-title">My Reservations</h2>

      {loading ? (
        <p>Loading...</p>
      ) : bookings.length === 0 ? (
        <p>No reservations found.</p>
      ) : (
        <div className="reservations-list">
          {bookings.map((b) => (
            <div
              key={b._id}
              className="reservation-card"
              style={{
                    backgroundImage: `url(${getLocationImage(b.location)})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
          }}
            >
              <div className="reservation-overlay">
                <div className="reservation-info">
                  <h3 className="location-title">
                    {b.location.toUpperCase()}
                  </h3>

                  <p>{b.date} • {b.time}</p>
                  <p>{b.guests} Guests</p>
                </div>

                <div
                  className={`status-badge ${
                    b.status?.toLowerCase() || "pending"
                  }`}
                >
                  {b.status || "Pending"}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}