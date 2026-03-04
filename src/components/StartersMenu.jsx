import React, { useState } from "react";
import "../Styles/Menu.css";

const starters = [
  {
    title: "Kallummakkaya Nirachathu",
    desc: "Malabar mussels stuffed with a spiced rice fennel paste, shallow-fried to a golden crisp.",
    price: "₹850",
    img: "https://www.recipesaresimple.com/wp-content/uploads/2017/02/Stuffed-Mussels-Kallumakkaya-Nirachathu-kerala.jpg",
  },
  {
    title: "Karimeen Pollichathu",
    desc: "Pearl Spot fish marinated in bird's eye chili masala, wrapped in charred banana leaves.",
    price: "₹1,250",
    img: "https://somethingiscooking.com/wp-content/uploads/2019/04/meen-2.jpg",
  },
  {
    title: "Chemmeen Kanthari",
    desc: "Jumbo prawns sautéed with crushed white kanthari chilies, shallots, and fresh curry leaves.",
    price: "₹1,150",
    img: "https://res.cloudinary.com/dmqmk49o1/image/upload/v1737115421/chemmeen-kanthari-fry-birds-eye-chilli-prawns-fry.jpg",
  },
  {
    title: "Koonthal Pepper Roast",
    desc: "Squid rings tossed in a dark, heavy pepper masala with crunchy coconut slivers.",
    price: "₹950",
    img: "https://img-global.cpcdn.com/recipes/10dc084ae32b9e1d/680x781cq80/naadan-koonthal-roastkerala-spicy-squid-fry-recipe-main-photo.jpg",
  },
  {
    title: "Beef Ularthiyathu",
    desc: "Slow-roasted prime beef chunks with black pepper and fried coconut—a Syrian Christian classic.",
    price: "₹1,050",
    img: "https://thefamiliarkitchen.com/wp-content/uploads/2019/06/5-IMG_5593-scaled.jpg",
  },
  {
    title: "Kozhi Kaalathappam",
    desc: "Savory steamed rice and chicken cake cubes, flash-fried and served with a ginger dip.",
    price: "₹750",
    img: "https://i0.wp.com/curryworld.me/wp-content/uploads/2018/06/dsc_0022-1.jpg?resize=4288%2C2848&ssl=1",
  },
  {
    title: "Nadan Kozhi Porichathu",
    desc: "Kashmiri chili-rubbed village style fried chicken with crisp curry leaf tempering.",
    price: "₹850",
    img: "https://gingerskillet.com/wp-content/uploads/2023/09/keralachickenfry_F.jpg",
  },
  {
    title: "Koon Kurumulagu",
    desc: "Wild button mushrooms tossed in a clarified butter pepper reduction with roasted garlic.",
    price: "₹650",
    img: "https://myfoodstory.com/wp-content/uploads/2020/09/Mushroom-Pepper-Fry-2.jpg",
  },
  {
    title: "Parippu Vada Royale",
    desc: "Crunchy hand-pressed lentil fritters infused with ginger and green chilies.",
    price: "₹450",
    img: "https://somethingiscooking.com/wp-content/uploads/2019/04/parippu-vada-2.jpg",
  },
  {
    title: "Ethakka Appam & Beef",
    desc: "Savory plantain fritters served with a signature sharp ginger-garlic reduction.",
    price: "₹550",
    img: "https://plus.unsplash.com/premium_photo-1714246610193-47ab117771a9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const StartersMenu = () => {
  const [preview, setPreview] = useState(starters[0]);

  return (
    <div className="menu-page">
      {/* HEADER */}
      <section className="menu-header">
        <span className="menu-eyebrow">RestoCabana Curations</span>
        <h1 className="menu-title">Kerala Signature Starters</h1>
        <p className="menu-subtitle">
          From the spice coasts to the misty highlands — an elegant journey of Kerala's finest beginnings.
        </p>
      </section>

      {/* CONTENT */}
      <section className="menu-layout">
        {/* LEFT — LIST */}
        <div className="menu-list">
          {starters.map((item, index) => (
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

export default StartersMenu;