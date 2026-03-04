import { useEffect, useState } from "react";
import ReservationTable from "../components/ReservationTable";
import OrdersTable from "./OrdersTable";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem("token");

      try {
        // Fetch Bookings
        const bookingRes = await fetch(
          "http://localhost:5000/api/booking/all",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const bookings = await bookingRes.json();

        // Fetch Orders
        const orderRes = await fetch(
          "http://localhost:5000/api/order/all",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const orders = await orderRes.json();

        if (Array.isArray(bookings) && Array.isArray(orders)) {
          const revenue = orders.reduce(
            (sum, order) => sum + order.total,
            0
          );

          setStats({
            totalBookings: bookings.length,
            totalOrders: orders.length,
            totalRevenue: revenue,
          });
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      
      {/* STATS SECTION */}
      <div
        style={{
          display: "flex",
          gap: "30px",
          marginBottom: "50px",
        }}
      >
        <div className="admin-card">
          <h2>{stats.totalBookings}</h2>
          <p>Total Reservations</p>
        </div>

        <div className="admin-card">
          <h2>{stats.totalOrders}</h2>
          <p>Total Orders</p>
        </div>

        <div className="admin-card">
          <h2>₹{stats.totalRevenue}</h2>
          <p>Total Revenue</p>
        </div>
      </div>

      {/* RESERVATIONS TABLE */}
      <h2 style={{ marginBottom: "20px" }}>Reservations</h2>
      <ReservationTable />

      {/* ORDERS TABLE */}
      <h2 style={{ marginTop: "60px", marginBottom: "20px" }}>
        Orders
      </h2>
      <OrdersTable />
    </div>
  );
}