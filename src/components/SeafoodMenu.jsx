import React from "react";
import "../Styles/MenuPage.css";

const seafoodSections = [
  {
    category: "The Banana Leaf & Clay Pot (Signatures)",
    items: [
      {
        name: "Karimeen Pollichathu",
        desc: "Legendary Pearl Spot fish marinated in a hand-ground spice paste, wrapped in charred banana leaves, and slow-roasted.",
        price: "₹1,450",
      },
      {
        name: "Meen Mulakittathu",
        desc: "Fiery red fish curry prepared with bird's eye chili and the sharp tang of Malabar tamarind (Kudampuli).",
        price: "₹1,250",
      },
      {
        name: "Nadan Crab Masala",
        desc: "Mud crabs simmered in a rich, dark roasted coconut gravy with highland spices and ginger.",
        price: "₹1,350",
      },
      {
        name: "Aleppey Fish Curry",
        desc: "A delicate, silky yellow curry featuring fresh catch cooked with raw mango and thick first-press coconut milk.",
        price: "₹1,150",
      },
    ],
  },
  {
    category: "Coastal Small Plates",
    items: [
      {
        name: "Kallummakkaya Nirachathu",
        desc: "Plump mussels stuffed with an aromatic rice and fennel paste, shallow-fried to a crisp golden brown.",
        price: "₹950",
      },
      {
        name: "Chemmeen Kanthari",
        desc: "Jumbo king prawns sautéed with crushed white kanthari chilies and fresh curry leaves for a sharp, clean heat.",
        price: "₹1,150",
      },
      {
        name: "Koonthal Pepper Roast",
        desc: "Tender squid rings tossed in a heavy black pepper reduction with crunchy, toasted coconut slivers.",
        price: "₹850",
      },
      {
        name: "Netholi Fry Royale",
        desc: "Crispy-fried anchovies marinated in a traditional deep-red spice paste of Kashmiri chili and fennel.",
        price: "₹650",
      },
      {
        name: "Malabar Fish Cutlets",
        desc: "Minced fish and potato medallions infused with ginger and green chilies, golden-breaded and served with date chutney.",
        price: "₹750",
      },
    ],
  },
  {
    category: "Heritage Curries & Creations",
    items: [
      {
        name: "Kerala Prawn Moilee",
        desc: "A sophisticated, mild turmeric curry with prawns simmered in fresh coconut milk and ginger juliennes.",
        price: "₹1,150",
      },
      {
        name: "Chemmeen Ularthiyathu",
        desc: "Slow-roasted prawns sautéed with garlic, shallots, and virgin coconut oil until dark and intensely aromatic.",
        price: "₹1,050",
      },
      {
        name: "Nadan Meen Peera",
        desc: "Sustainable small fish prepared with coarsely grated coconut, bird's eye chili, and dried Malabar tamarind.",
        price: "₹850",
      },
      {
        name: "Malabar Fish Biryani",
        desc: "Premium short-grain Khaima rice layered with spiced fish fillets, caramelized onions, and heritage coastal spices.",
        price: "₹1,650",
      },
    ],
  },
];

const SeafoodMenu = () => {
  return (
    <div className="menu-page">
      {/* HEADER */}
      <section className="menu-header">
        <span className="menu-eyebrow">RestoCabana Curations</span>
        <h1 className="menu-title">Seafood / Coastal catch</h1>
        <p className="menu-subtitle">
          A celebration of the Malabar coast — heritage techniques, 
          caught-daily ingredients, and the deep, aromatic spices of the Arabian Sea.
        </p>
      </section>

      {/* MENU CONTENT */}
      <section className="menu-sections">
        {seafoodSections.map((section, index) => (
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

export default SeafoodMenu;