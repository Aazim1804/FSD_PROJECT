import React from "react";
import "../Styles/Locations.css";
import kochi from "../images/kochi.jpg";
import munnar from "../images/munnar.jpg";
import kovalam from "../images/kovalam.jpg";
import wayanad from "../images/wayanad.jpg";
import bangalore from "../images/bangalore.jpg";
import mumbai from "../images/mumbai.jpg";

const branches = [
{
id: 1,
name: "The Malabar Harbor",
city: "Kochi, Kerala",
address: "Fort Kochi Waterfront, Kerala",
image: kochi,
description: "Waterfront seafood fine dining inspired by the spice ports and colonial charm of historic Fort Kochi."
},

{
id: 2,
name: "Highland Spice Pavilion",
city: "Munnar, Kerala",
address: "Tea Valley Ridge, Munnar Hills",
image: munnar,
description: "A serene hilltop restaurant overlooking lush tea plantations, celebrating Kerala's mountain flavors."
},

{
id: 3,
name: "The Arabian Coast Deck",
city: "Kovalam, Kerala",
address: "Lighthouse Beach Road, Kovalam",
image: kovalam,
description: "Sunset beachside dining featuring Kerala's legendary seafood and coastal spice traditions."
},

{
id: 4,
name: "Rainforest Spice Estate",
city: "Wayanad, Kerala",
address: "Western Ghats Rainforest Reserve",
image: wayanad,
description: "A forest-inspired culinary retreat surrounded by misty hills and aromatic spice plantations."
},

{
id: 5,
name: "The Spice Capital Atrium",
city: "Bangalore, Karnataka",
address: "Indiranagar Culinary District, Bangalore",
image: bangalore,
description: "A contemporary Kerala dining experience bringing Malabar spices to Bangalore's vibrant food scene."
},

{
id: 6,
name: "The Malabar Skyline",
city: "Mumbai, Maharashtra",
address: "Marine Drive Rooftop Terrace",
image: mumbai,
description: "Luxury rooftop dining overlooking the Arabian Sea, celebrating the elegance of Kerala cuisine."
}
];

const Locations = () => {
  return (
    <div className="locations-container">
      <div className="locations-header">
        <span className="gold-eyebrow">The World of RestoCabana</span>
        <h1>Global Branches</h1>
        <div className="header-divider"></div>
        <p className="locations-tagline">Discover RestoCabana across India's most breathtaking destinations.</p>
      </div>

      <div className="locations-grid">
        {branches.map((branch) => (
          <div key={branch.id} className="location-card">
            <div className="location-image-wrapper">
              <img src={branch.image} alt={branch.name} />
              <div className="location-badge">{branch.city}</div>
            </div>
            <div className="location-content">
              <h3>{branch.name}</h3>
              <p className="location-address">{branch.address}</p>
              <p className="location-description">{branch.description}</p>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Locations;