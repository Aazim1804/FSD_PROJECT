import { useEffect, useState } from "react";
import "../Styles/Reservations.css";

export default function Reservations() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const getLocationImage = (location) => {
    const images = {
      beachside:
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1000",
      downtown:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000",
      uptown:
        "https://images.unsplash.com/photo-1544148103-0773bf10d330",
      obsidian:
        "https://media.istockphoto.com/id/1126687457/photo/luxury-restaurant-table-with-beautiful-landscape-view-in-alpine-mountains.webp?a=1&b=1&s=612x612&w=0&k=20&c=zLgb7vY5YIM2azhNG-W_OJiZ3Gec3d0LPUs5uAxYMag=",
      sakura:
       "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1000",
      velvet:
         "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1000",
    };

    return images[location] || images.beachside;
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
          "http://localhost:5000/api/booking/my",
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