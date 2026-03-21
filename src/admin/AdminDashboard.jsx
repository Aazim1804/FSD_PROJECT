import { useEffect, useState } from "react";
import "../Styles/AdminDashboard.css";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [revenue, setRevenue] = useState({});
  const [orders, setOrders] = useState([]);

  /* ================= FETCH REVENUE ================= */
  useEffect(() => {
    const fetchRevenue = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/admin/revenue`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        setRevenue(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchRevenue();
  }, []);

  /* ================= FETCH ORDERS ================= */
  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/admin/orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  /* ================= UPDATE ORDER STATUS ================= */
  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/admin/orders/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= ADD MENU ITEM ================= */
  const handleAddMenu = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      const form = new FormData(e.target);

      const res = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/menu/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: form.get("name"),
          description: form.get("description"),
          price: Number(form.get("price")),
          category: form.get("category"),
          image: form.get("image"),
        }),
      });

      if (!res.ok) throw new Error("Failed to add");

      alert("Item Added ✅");
      e.target.reset();
    } catch (err) {
      console.error(err);
      alert("Error adding item ❌");
    }
  };

  return (
    <div className="admin-page">
      {/* SIDEBAR */}
      <div className="admin-sidebar">
        <h2>Admin</h2>

        <button onClick={() => setActiveTab("dashboard")}>Dashboard</button>
        <button onClick={() => setActiveTab("orders")}>Orders</button>
        <button onClick={() => setActiveTab("menu")}>Menu</button>
      </div>

      {/* MAIN */}
      <div className="admin-content">
        {/* DASHBOARD */}
        {activeTab === "dashboard" && (
          <div className="admin-dashboard">
            <h1>Dashboard</h1>

            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Revenue</h3>
                <p>₹ {revenue.total || 0}</p>
              </div>

              <div className="stat-card">
                <h3>Today Revenue</h3>
                <p>₹ {revenue.today || 0}</p>
              </div>

              <div className="stat-card">
                <h3>Total Orders</h3>
                <p>{revenue.orders || 0}</p>
              </div>
            </div>
          </div>
        )}

        {/* ORDERS */}
        {activeTab === "orders" && (
          <div className="admin-orders">
            <h1>Orders</h1>

            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <h3>{order.fullName}</h3>
                <p>{order.deliveryAddress}</p>
                <p>₹ {order.total}</p>
                <p>Status: {order.status}</p>

                <div className="order-actions">
                  <button onClick={() => updateStatus(order._id, "Preparing")}>
                    Preparing
                  </button>
                  <button
                    onClick={() => updateStatus(order._id, "Out for Delivery")}
                  >
                    Dispatch
                  </button>
                  <button onClick={() => updateStatus(order._id, "Delivered")}>
                    Delivered
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* MENU */}
        {activeTab === "menu" && (
          <div className="admin-menu">
            <h1>Add Menu Item</h1>

            <form onSubmit={handleAddMenu} className="menu-form">
              <input name="name" placeholder="Dish Name" required />
              <input name="description" placeholder="Description" required />
              <input name="price" type="number" placeholder="Price" required />

              <select name="category" required>
                <option value="">Select Category</option>
                <option value="starters">Starters</option>
                <option value="mains">Main Course</option>
                <option value="seafood">Seafood</option>
                <option value="desserts">Desserts</option>
                <option value="beverages">Beverages</option>
              </select>

              <input name="image" placeholder="Image URL" required />

              <button type="submit">Add Item</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}