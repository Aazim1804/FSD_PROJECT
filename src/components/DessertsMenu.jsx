import React, { useState } from "react";
import "../Styles/MenuPage.css";

const dessertSections = [
  {
    category: "Heritage Payasams & Puddings",
    items: [
      {
        name: "Ada Pradhaman",
        desc: "The crown jewel of Kerala; handmade rice flakes slow-simmered in a rich, dark jaggery and thick coconut milk reduction.",
        price: "₹650",
        img: "https://www.sharmispassions.com/wp-content/uploads/2022/09/ada-pradhaman4.jpg",
      },
      {
        name: "Palada Payasam",
        desc: "A delicate, silk-textured pink pudding crafted by slow-reducing fresh milk with rice flakes and white gold sugar.",
        price: "₹650",
        img: "https://www.blendwithspices.com/wp-content/uploads/2025/08/palada-payasam-recipe.jpg",
      },
      {
        name: "Chakka Pradhaman",
        desc: "A seasonal luxury of ripe jackfruit preserve simmered with ginger-infused jaggery and roasted coconut slivers.",
        price: "₹750",
        img: "https://www.jinooskitchen.com/wp-content/uploads/2018/04/chakka-payasam-final2-500x500.jpg",
      },
      {
        name: "Parippu Pradhaman",
        desc: "Coarsely ground moong dal slow-cooked in a heavy jaggery reduction, flavored with cardamom and ghee-roasted cashews.",
        price: "₹550",
        img: "https://www.sharmispassions.com/wp-content/uploads/2017/08/paruppu-pradhaman-recipe.jpg",
      },
      {
        name: "Semiya Payasam Royale",
        desc: "Ghee-toasted vermicelli simmered in cardamom-scented milk with a generous layering of raisins and nuts.",
        price: "₹550",
        img: "https://i0.wp.com/mariasmenu.com/wp-content/uploads/Semiya-Payasam.png?fit=650%2C878&ssl=1",
      },
    ],
  },
  {
    category: "Chilled Creations & Faloodas",
    items: [
      {
        name: "Royal Malabar Falooda",
        desc: "A signature towering dessert with rose vermicelli, basil seeds, fresh seasonal fruits, and premium dry fruit infusions.",
        price: "₹950",
        img: "https://images.archanaskitchen.com/images/recipes/indian/sweet-recipes/KESAR_PISTA_FALOODA_45f189deb4.jpg",
      },
      {
        name: "Tender Coconut Ice Cream",
        desc: "Velvety cream base infused with real Malabar tender coconut bits—minimalist and refreshing.",
        price: "₹450",
        img: "https://www.sharmispassions.com/wp-content/uploads/2019/05/TenderCoconutIcecream11.jpg",
      },
      {
        name: "Spiced Jaggery Ice Cream",
        desc: "A daring fusion of smoky dark jaggery and toasted cashews, crafted for a rich, textured palate.",
        price: "₹550",
        img: "https://jaatreicecream.com/cdn/shop/products/AFX_8702_700x.jpg?v=1643126980",
      },
      {
        name: "Kanthari Lemon Sorbet",
        desc: "A bold, palate-cleansing sorbet featuring the sharp heat of white bird's eye chili tempered with sweet citrus.",
        price: "₹450",
        img: "https://lmld.org/wp-content/uploads/2022/07/Lemon-Sorbet-6.jpg",
      },
      {
        name: "Saffron & Dry Fruit Falooda",
        desc: "Heritage saffron-infused chilled treat packed with dates, figs, almonds, and pistachios.",
        price: "₹1,050",
        img: "https://ruchisvegkitchen.com/wp-content/uploads/2019/04/img_20190406_165111_wm_wm.jpg?w=640",
      },
    ],
  },
];

const DessertsMenu = () => {
  const [preview, setPreview] = useState(dessertSections[0].items[0]);

  return (
    <div className="menu-page">
      {/* HEADER */}
      <section className="menu-header">
        <span className="menu-eyebrow">RestoCabana Curations</span>
        <h1 className="menu-title">Sweet Traditions</h1>
        <p className="menu-subtitle">
          A refined conclusion to your journey — where warm heritage meets chilled modern luxury.
        </p>
      </section>

      {/* CONTENT */}
      <section className="menu-layout">
        {/* LEFT — MENU */}
        <div className="menu-list">
          {dessertSections.map((section, index) => (
            <div className="menu-section" key={index}>
              <h2 className="menu-section-title">{section.category}</h2>

              {section.items.map((item, i) => (
                <div
                  key={i}
                  className={`menu-item ${preview.name === item.name ? "active" : ""}`}
                  onMouseEnter={() => setPreview(item)}
                >
                  <div className="menu-item-header">
                    <h3>{item.name}</h3>
                    <span className="menu-price">{item.price}</span>
                  </div>
                  <p className="menu-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* RIGHT — PREVIEW */}
        <div className="menu-preview-fixed">
          <div className="menu-preview-fixed-inner">
            <div
              className="menu-preview-image"
              style={{ backgroundImage: `url(${preview.img})` }}
            />
            <div className="menu-preview-text">
              <h3>{preview.name}</h3>
              <p>{preview.desc}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DessertsMenu;