// src/admin/ReservationTable.jsx

import { useEffect, useState } from "react";

export default function ReservationTable() {
  const [reservations, setReservations] = useState([]);

  const fetchBookings = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/booking/all`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();
    setReservations(data);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("token");

    await fetch(
      `${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/booking/${id}/status`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      }
    );

    fetchBookings();
  };

  return (
    <div className="admin-table">
      <h3>All Reservations</h3>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Guests</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {reservations.map((r) => (
            <tr key={r._id}>
              <td>{r.fullName}</td>
              <td>{r.email}</td>
              <td>{r.guests}</td>
              <td>{r.date}</td>
              <td>{r.time}</td>
              <td>{r.status}</td>
              <td>
                <button
                  onClick={() => updateStatus(r._id, "Confirmed")}
                >
                  Confirm
                </button>

                <button
                  onClick={() => updateStatus(r._id, "Cancelled")}
                >
                  Cancel
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}