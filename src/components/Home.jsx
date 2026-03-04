import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal";
import "../Styles/Home.css";

const heroImages = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=2000"
];

const dishes = [
  {
    name: "Italian Truffle Pasta",
    img: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=1000",
  },
  {
    name: "Sun Salted Branzino",
    img: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=1000",
  },
  {
    name: "Grilled Sea Bass",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=1000",
  },
  {
    name: "Liquid Gold Cocktail",
    img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000",
  },
];

const Home = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleProtectedAction = (path) => {
    const token = localStorage.getItem("token");
    if (!token) {
      setShowAuth(true);
    } else {
      navigate(path);
    }
  };

  return (
    <>
      <div className="home-container">

        {/* HERO */}
        <section className="hero-full">
          {heroImages.map((img, index) => (
            <div
              key={index}
              className={`hero-bg ${index === activeIndex ? "active" : ""}`}
              style={{ backgroundImage: `url(${img})` }}
            />
          ))}

          <div className="hero-overlay" />

          <div className="hero-content">
            <h1 className="hero-title">
              Welcome to <span>RestoCabana</span>
            </h1>

            <div className="hero-buttons">
              <button className="hero-btn" onClick={() => handleProtectedAction("/book-table")}>
                Book a Table
              </button>
              <button className="hero-btn" onClick={() => handleProtectedAction("/view-menus")}>
                Main Menu
              </button>
              <button className="hero-btn" onClick={() => handleProtectedAction("/delivery")}>
                Order
              </button>
            </div>

            <p className="hero-footer-text">
              Dine in, delivery & carry out now available worldwide
            </p>
          </div>
        </section>

        {/* CHEF SECTION */}
        <section className="chef-philosophy">
          <div className="chef-image">
            <img
              src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1200"
              alt="Executive Chef"
            />
          </div>

          <div className="chef-content">
            <span className="chef-eyebrow">From the Kitchen</span>
            <blockquote className="chef-quote">
              “Great food is not about complexity.
              <br />
              It’s about honesty, patience & respect for ingredients.”
            </blockquote>
            <p className="chef-story">
              At RestoCabana, every dish begins with tradition and ends in perfection.
            </p>
          </div>
        </section>

        <section className="signature-intro">
  <span className="signature-eyebrow">Culinary Excellence</span>
  <h2 className="signature-heading">
    Our Signature Creations
  </h2>
  <p className="signature-description">
    A curated collection of our most celebrated dishes —
    crafted with precision, inspired by tradition, and perfected with passion.
  </p>
</section>
        
      

        {/* SIGNATURE GRID */}
        <section className="signature-editorial">
          {dishes.map((dish, index) => (
            <div className="editorial-column" key={index}>
              <div
                className="editorial-bg"
                style={{ backgroundImage: `url(${dish.img})` }}
              />
              <div className="editorial-content">
                <h3 className="editorial-title">{dish.name}</h3>
                <div className="editorial-line" />
              </div>
            </div>
          ))}
        </section>

      </div>

      {showAuth && (
        <AuthModal onAuthenticated={() => setShowAuth(false)} />
      )}
    </>
  );
};

export default Home;