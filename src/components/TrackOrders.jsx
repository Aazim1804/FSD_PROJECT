import { useEffect, useState } from "react";
import "../Styles/TrackOrders.css";

const statusSteps = [
  "Processing",
  "Preparing",
  "Out for Delivery",
  "Delivered",
];

export default function TrackOrders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const res = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/order/my`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    if (res.ok) setOrders(data);
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  const getStepIndex = (status) => {
    return statusSteps.indexOf(status);
  };

  return (
    <div className="track-page">
      <h2>My Orders</h2>

      {orders.length === 0 && <p>No orders placed.</p>}

      {orders.map((order) => {
        const activeStep = getStepIndex(order.status);

        return (
          <div key={order._id} className="order-card">

            <div className="order-header">
              <span>Total: ₹{order.total}</span>
              <span className="status-text">{order.status}</span>
            </div>

            {/* GOLD PROGRESS BAR */}
            <div className="progress-container">
              {statusSteps.map((step, index) => (
                <div key={step} className="progress-step">
                  <div
                    className={`circle ${
                      index <= activeStep ? "active" : ""
                    }`}
                  >
                    {index + 1}
                  </div>
                  <span
                    className={`step-label ${
                      index <= activeStep ? "active-text" : ""
                    }`}
                  >
                    {step}
                  </span>
                </div>
              ))}
            </div>

            <div className="order-details">
              <p><strong>Delivery Time:</strong> {order.deliveryTime}</p>
              <p><strong>Address:</strong> {order.deliveryAddress}</p>
            </div>

          </div>
        );
      })}
    </div>
  );
}