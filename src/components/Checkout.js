import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 1. Import useNavigate
import "../Styles/Checkout.css";

const Checkout = () => {
  const navigate = useNavigate(); // 2. Initialize navigate

  // Temporary dummy data
  const orderItems = [
    { name: "Beef Wellington", price: 2850 },
    { name: "Dark Chocolate Fondant", price: 1250 },
  ];

  const total = orderItems.reduce((sum, i) => sum + i.price, 0);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    deliveryAddress: "",
    deliveryTime: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 3. Create the click handler
  const handlePlaceOrder = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        return;
      }

      const response = await fetch(
        `${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/order/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            orderItems,
            total,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Order Placed Successfully!");
        // 4. Navigate to success page and pass the total via state
        navigate("/order-success", {
          state: { total: total }
        });
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div className="checkout-page">
      {/* HEADER */}
      <section className="checkout-header">
        <span className="checkout-eyebrow">RestoCabana</span>
        <h1 className="checkout-title">Order Summary</h1>
        <p className="checkout-subtitle">
          Please review your order and provide delivery details.
        </p>
      </section>

      {/* CONTENT */}
      <section className="checkout-layout">
        {/* LEFT — ORDER */}
        <div className="checkout-order">
          <h2>Your Order</h2>
          <ul className="checkout-items">
            {orderItems.map((item, index) => (
              <li key={index}>
                <span>{item.name}</span>
                <strong>₹{item.price}</strong>
              </li>
            ))}
          </ul>
          <div className="checkout-total">
            <span>Total</span>
            <strong>₹{total}</strong>
          </div>
        </div>

        {/* RIGHT — DETAILS */}
        <div className="checkout-form">
          <h2>Delivery Details</h2>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="John Doe" 
            />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input 
              type="tel" 
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210" 
            />
          </div>
          <div className="form-group">
            <label>Delivery Address</label>
            <textarea 
              name="deliveryAddress"
              value={formData.deliveryAddress}
              onChange={handleChange}
              placeholder="Street, city, landmark…" 
            />
          </div>
          <div className="form-group">
            <label>Preferred Delivery Time</label>
            <input 
              type="time" 
              name="deliveryTime"
              value={formData.deliveryTime}
              onChange={handleChange}
            />
          </div>

          {/* 5. Attach the onClick handler */}
          <button 
            className="place-order-btn" 
            onClick={handlePlaceOrder}
          >
            Place Order
          </button>
        </div>
      </section>
    </div>
  );
};

export default Checkout;