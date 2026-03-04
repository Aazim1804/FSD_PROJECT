import React from "react";
import "../Styles/MenuPage.css";

const mainCourseSections = [
  {
    category: "Highland Meats & Poultry",
    items: [
      {
        name: "Thalassery Chicken Biryani",
        desc: "Fragrant short-grain Khaima rice layered with slow-cooked Malabar spiced chicken, caramelized onions, and cashews.",
        price: "₹1,850",
      },
      {
        name: "Nadan Kozhi Varutharacha",
        desc: "Chicken simmered in a deep, dark gravy of hand-roasted coconut and heritage spices.",
        price: "₹1,450",
      },
      {
        name: "Syrian Christian Beef Stew",
        desc: "Tender beef chunks and garden vegetables slow-simmered in a sophisticated, silky coconut milk reduction.",
        price: "₹1,650",
      },
      {
        name: "Mutton Ishtu",
        desc: "Succulent mutton pieces simmered in thick, first-press coconut milk with whole aromatic spices and ginger.",
        price: "₹1,950",
      },
      {
        name: "Kuttanadan Duck Mapas",
        desc: "Slow-cooked duck in a creamy coconut gravy with a sharp, signature hit of black pepper and curry leaves.",
        price: "₹1,750",
      },
      {
        name: "Beef Ularthiyathu",
        desc: "Prime beef chunks slow-roasted with black pepper, garlic, and hand-cut fried coconut slivers.",
        price: "₹1,550",
      },
    ],
  },
  {
    category: "Earth & Heritage (Vegetarian)",
    items: [
      {
        name: "Avial Royale",
        desc: "A sophisticated medley of tropical vegetables in a thick, coarse coconut and cumin-yogurt base.",
        price: "₹950",
      },
      {
        name: "Olan",
        desc: "Minimalist ash gourd and red cowpeas simmered in thin, fresh coconut milk with a drizzle of virgin coconut oil.",
        price: "₹850",
      },
      {
        name: "Pineapple Pulissery",
        desc: "Ripe honey-pineapple in a sweet and sour tempered yogurt-coconut gravy.",
        price: "₹950",
      },
      {
        name: "Mambazha Pulissery (Seasonal)",
        desc: "A luxury preparation of whole ripe mangoes in a spiced yogurt-coconut reduction.",
        price: "₹1,250",
      },
      {
        name: "Vegetable Cashew Kurma",
        desc: "Seasonal vegetables in a velvety white gravy enriched with cashew paste and cardamom.",
        price: "₹1,050",
      },
      {
        name: "Yam & Plantain Kalan",
        desc: "A traditional thick, sour curry of yam and plantain with toasted black pepper and yogurt.",
        price: "₹950",
      },
    ],
  },
  {
    category: "Traditional Staples",
    items: [
      {
        name: "Signature Appam (2 pcs)",
        desc: "Lace-edged, fermented rice hoppers with a soft, cloud-like center.",
        price: "₹150",
      },
      {
        name: "Malabar Parotta (2 pcs)",
        desc: "Flaky, multi-layered hand-tossed flatbread grilled with clarified butter.",
        price: "₹180",
      },
      {
        name: "Puttu & Kadala",
        desc: "Steamed rice flour cylinders with coconut shavings, served with a spicy black chickpea curry.",
        price: "₹450",
      },
      {
        name: "Nool Puttu (Idiyappam)",
        desc: "Delicate steamed rice string hoppers, perfect for soaking up rich stews.",
        price: "₹250",
      },
    ],
  },
];

const MainCourseMenu = () => {
  return (
    <div className="menu-page">
      {/* HEADER */}
      <section className="menu-header">
        <span className="menu-eyebrow">RestoCabana Curations</span>
        <h1 className="menu-title">Main Course</h1>
        <p className="menu-subtitle">
          An aromatic journey through the highlands and hinterlands of Kerala — 
          crafted with heritage techniques and refined spices.
        </p>
      </section>

      {/* MENU CONTENT */}
      <section className="menu-sections">
        {mainCourseSections.map((section, index) => (
          <div className="menu-section" key={index}>
            <h2 className="menu-section-title">{section.category}</h2>

            <div className="menu-grid">
              {section.items.map((item, i) => (
                <div className="menu-item" key={i}>
                  <div className="menu-item-header">
                    <h3>{item.name}</h3>
                    <span>{item.price}</span>
                  </div>
                  <p className="menu-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default MainCourseMenu;