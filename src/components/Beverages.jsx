import React, { useState } from "react";
import "../Styles/Menu.css";
import sambharam from "../images/sambharam.jpg";
import sulaimani from "../images/sulaimani.jpg";
import kulukki from "../images/kulukki.jpg";
import elaneer from "../images/elaneer.jpg";
import sharjah from "../images/sharjah.jpg";
import panak from "../images/panakam.jpg";
import manga from "../images/mangojuice.jpg";
const beverages = [
  {
    title: "Sambharam (Spiced Buttermilk)",
    desc: "Thin buttermilk infused with bird's eye chilies, ginger, curry leaves and shallots. Cooling, spicy and savory all at once.",
    price: "₹120",
    img: sambharam,
  },
  {
    title: "Sulaimani Tea",
    desc: "A golden Malabar black tea brewed with cardamom, cinnamon and ginger, finished with a squeeze of lemon.",
    price: "₹140",
    img: sulaimani,
  },
  {
    title: "Kulukki Sarbath",
    desc: "A famous Kochi street drink — shaken lemonade with basil seeds, green chili and pineapple chunks.",
    price: "₹180",
    img: kulukki,
  },
  {
    title: "Elaneer (Tender Coconut Water)",
    desc: "Fresh tender coconut water served directly from the shell — Kerala’s most refreshing natural drink.",
    price: "₹160",
    img: elaneer,
  },
  {
    title: "Sharjah Shake",
    desc: "Legendary Kerala milkshake made with frozen milk, Njali Poovan banana and a touch of Boost.",
    price: "₹220",
    img: sharjah,
  },
  {
    title: "Panakam",
    desc: "Traditional jaggery drink flavored with dry ginger and cardamom — refreshing and energizing.",
    price: "₹150",
    img: panak,
  },
  {
    title: "Pacha Manga Juice",
    desc: "Raw mango drink with ginger and green chili giving a spicy refreshing summer kick.",
    price: "₹170",
    img: manga,
  },
];

const BeveragesMenu = () => {
  const [preview, setPreview] = useState(beverages[0]);

  return (
    <div className="menu-page">

      {/* HEADER */}
      <section className="menu-header">
        <span className="menu-eyebrow">RestoCabana Curations</span>
        <h1 className="menu-title">Kerala Signature Beverages</h1>
        <p className="menu-subtitle">
          From Ayurvedic elixirs to coastal refreshments — discover Kerala’s most iconic drinks.
        </p>
      </section>

      {/* CONTENT */}
      <section className="menu-layout">

        {/* LEFT — LIST */}
        <div className="menu-list">
          {beverages.map((item, index) => (
            <div
              className={`menu-item ${preview.title === item.title ? "active" : ""}`}
              key={index}
              onMouseEnter={() => setPreview(item)}
            >
              <div className="menu-item-header">
                <h3>{item.title}</h3>
                <span className="menu-price">{item.price}</span>
              </div>

              <p className="menu-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* RIGHT — STICKY PREVIEW */}
        <div className="menu-preview-fixed">
          <div className="menu-preview-fixed-inner">

            <div
              className="menu-preview-image"
              style={{ backgroundImage: `url(${preview.img})` }}
            />

            <div className="menu-preview-text">
              <h3>{preview.title}</h3>
              <p>{preview.desc}</p>
              <div className="preview-divider" />
            </div>

          </div>
        </div>

      </section>

    </div>
  );
};

export default BeveragesMenu;