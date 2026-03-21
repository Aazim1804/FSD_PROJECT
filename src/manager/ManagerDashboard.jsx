import { useEffect, useState } from "react";
import "../Styles/ManagerDashboard.css";

export default function ManagerDashboard() {
  const [bookings, setBookings] = useState([]);

  const token = localStorage.getItem("token");

  const fetchBookings = async () => {
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/booking/manager`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();
      console.log("API response:", data);

      if (Array.isArray(data)) {
        setBookings(data);
      } else if (Array.isArray(data.bookings)) {
        setBookings(data.bookings);
      } else if (Array.isArray(data.data)) {
        setBookings(data.data);
      } else {
        setBookings([]);
      }
    } catch (error) {
      console.error("Error fetching bookings:", error);
      setBookings([]);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/booking/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      fetchBookings();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  return (
    <div className="manager-page">
      <div className="manager-header">
        <span className="manager-eyebrow">RestoCabana</span>
        <h1>Branch Reservations</h1>
        <div className="divider"></div>
      </div>

      <div className="reservation-grid">
        {bookings.length === 0 && (
          <p className="no-bookings">No reservations found.</p>
        )}

        {bookings.map((b) => (
          <div key={b._id} className="reservation-card">
            <div className="reservation-info">
              <h3>{b.fullName}</h3>

              <p className="reservation-meta">
                {b.date} • {b.time}
              </p>

              <p className="reservation-meta">
                {b.guests} Guests
              </p>

              <span className={`status ${b.status.toLowerCase()}`}>
                {b.status}
              </span>
            </div>

            {b.status === "Pending" && (
              <div className="reservation-actions">
                <button
                  className="btn-confirm"
                  onClick={() => updateStatus(b._id, "Confirmed")}
                >
                  Accept
                </button>

                <button
                  className="btn-cancel"
                  onClick={() => updateStatus(b._id, "Cancelled")}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}