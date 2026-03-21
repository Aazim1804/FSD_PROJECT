import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Delivery.css";

const menuData = {
  Starters: [
    { name: "Kallummakkaya Nirachathu", price: 250 },
    { name: "Karimeen Pollichathu", price: 1250 },
    { name: "Chemmeen Kanthari", price: 1150 },
    { name: "Koonthal Pepper Roast", price: 950 },
    { name: "Beef Ularthiyathu", price: 550 },
    { name: "Kozhi Kaalathappam", price: 250 },
    { name: "Nadan Kozhi Porichathu", price: 410 },
    { name: "Koon Kurumulagu", price: 650 },
    { name: "Parippu Vada Royale", price: 100 },
    { name: "Ethakka Appam & Beef", price: 100 },
  ],

  "Main Course": [
    { name: "Thalassery Chicken Biryani", price: 350 },
    { name: "Nadan Kozhi Varutharacha", price: 850 },
    { name: "Syrian Christian Beef Stew", price: 1000 },
    { name: "Mutton Ishtu", price: 1200 },
    { name: "Kuttanadan Duck Mapas", price: 950 },
    { name: "Beef Ularthiyathu", price: 485 },
    { name: "Avial Royale", price: 450 },
    { name: "Olan", price: 450 },
    { name: "Pineapple Pulissery", price: 400 },
    { name: "Vegetable Cashew Kurma", price: 240 },
  ],

  Seafood: [
    { name: "Karimeen Pollichathu", price: 1250 },
    { name: "Meen Mulakittathu", price: 1250 },
    { name: "Nadan Crab Masala", price: 1350 },
    { name: "Aleppey Fish Curry", price: 1150 },
    { name: "Kallummakkaya Nirachathu", price: 950 },
    { name: "Chemmeen Kanthari", price: 1150 },
    { name: "Koonthal Pepper Roast", price: 850 },
    { name: "Netholi Fry Royale", price: 650 },
    { name: "Malabar Fish Cutlets", price: 750 },
  ],

  Desserts: [
    { name: "Ada Pradhaman", price: 250 },
    { name: "Palada Payasam", price: 285 },
    { name: "Chakka Pradhaman", price: 240 },
    { name: "Parippu Pradhaman", price: 280 },
    { name: "Semiya Payasam Royale", price: 550 },
    { name: "Royal Malabar Falooda", price: 410 },
    { name: "Tender Coconut Ice Cream", price: 240 },
    { name: "Spiced Jaggery Ice Cream", price: 290 },
    { name: "Kanthari Lemon Sorbet", price: 450 },
    { name: "Saffron & Dry Fruit Falooda", price: 1050 },
  ],

  Beverages: [
    { name: "Sambharam (Spiced Buttermilk)", price: 120 },
    { name: "Sulaimani Tea", price: 140 },
    { name: "Kulukki Sarbath", price: 180 },
    { name: "Elaneer (Tender Coconut Water)", price: 160 },
    { name: "Sharjah Shake", price: 220 },
    { name: "Panakam", price: 150 },
    { name: "Pacha Manga Juice", price: 170 },
  ],
};

const categories = Object.keys(menuData);

const Delivery = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("Starters");
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    navigate("/checkout", {
      state: { cart, total },
    });
  };

  return (
    <div className="delivery-page">

      {/* HERO */}
      <section className="delivery-hero">
        <span className="delivery-eyebrow">RestoCabana Delivery</span>
        <h1 className="delivery-title">
          Delivered with <br /> Precision & Care
        </h1>
        <p className="delivery-subtitle">
          Our signature cuisine, thoughtfully packaged and delivered
          with the same elegance you expect at our table.
        </p>
      </section>

      {/* CATEGORY NAV */}
      <section className="delivery-categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={activeCategory === cat ? "active" : ""}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* MAIN CONTENT */}
      <section className="delivery-layout">

        {/* MENU */}
        <div className="delivery-menu">
          {menuData[activeCategory].map((item, index) => (
            <div className="delivery-item" key={index}>
              <div>
                <h3>{item.name}</h3>
                <span className="price">₹{item.price}</span>
              </div>
              <button onClick={() => addToCart(item)}>Add</button>
            </div>
          ))}
        </div>

        {/* CART */}
        <aside className="delivery-cart">
          <h3>Your Order</h3>

          {cart.length === 0 ? (
            <p className="empty-cart">No items added</p>
          ) : (
            <>
              <ul>
                {cart.map((item, i) => (
                  <li key={i}>
                    {item.name}
                    <span>₹{item.price}</span>
                  </li>
                ))}
              </ul>

              <div className="cart-total">
                <span>Total</span>
                <strong>₹{total}</strong>
              </div>

              {/* ✅ FIXED BUTTON */}
              <button
                className="checkout-btn"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>
            </>
          )}
        </aside>

      </section>
    </div>
  );
};

export default Delivery;
