import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      "http://localhost:5000/api/order/all",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();
    setOrders(data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("token");

    await fetch(
      `http://localhost:5000/api/order/${id}/status`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      }
    );

    fetchOrders();
  };

  const totalRevenue = orders.reduce(
    (acc, order) => acc + order.total,
    0
  );

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h2>All Orders</h2>
      <h3>Total Revenue: ₹{totalRevenue}</h3>

      {orders.map((order) => (
        <div key={order._id} style={{ marginBottom: "20px", background:"#111", padding:"20px", borderRadius:"10px" }}>
          <p>{order.email}</p>
          <p>Total: ₹{order.total}</p>
          <p>Status: {order.status}</p>

          <button onClick={() => updateStatus(order._id, "Preparing")}>
            Preparing
          </button>
          <button onClick={() => updateStatus(order._id, "Out for Delivery")}>
            Out for Delivery
          </button>
          <button onClick={() => updateStatus(order._id, "Delivered")}>
            Delivered
          </button>
        </div>
      ))}
    </div>
  );
}