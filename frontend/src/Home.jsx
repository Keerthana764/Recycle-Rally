import React from "react";
import { useNavigate } from "react-router-dom";
import { FaRecycle, FaLeaf, FaMapMarkedAlt, FaShieldAlt } from "react-icons/fa";
import Nav from "./componentes/Navation";
import Slider from "./componentes/Slider";
import Bsm from "./componentes/Bsm";
import About from "./componentes/About";
import Contact from "./componentes/Contact";
import Footer from "./componentes/Footer";
import "./home.css";

const impactItems = [
  {
    icon: <FaRecycle />,
    title: "Circular Economy",
    desc: "Diverting plastic, metal, and paper away from landfills into reuse.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Verified Traders",
    desc: "Trusted buyers and sellers with transparent material listings.",
  },
  {
    icon: <FaLeaf />,
    title: "Eco-Friendly Impact",
    desc: "Lower carbon footprint with responsible waste recovery.",
  },
  {
    icon: <FaMapMarkedAlt />,
    title: "Local Scrap Network",
    desc: "Locate nearby recycling centers and scrap shops on the map.",
  },
];

const materialCategories = [
  { emoji: "🧴", name: "Plastic Scrap", tag: "PET, HDPE, LDPE" },
  { emoji: "🔩", name: "Metal & Steel", tag: "Iron, Copper, Brass" },
  { emoji: "📦", name: "Paper & Cardboard", tag: "Kraft, Newsprint" },
  { emoji: "🍾", name: "Glass Waste", tag: "Clear & Colored" },
  { emoji: "💻", name: "E-Waste", tag: "Circuit & Electronics" },
];

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div id="home">
        <Nav />
      </div>

      <section className="eco-hero">
        <div className="eco-hero-orb orb-1" />
        <div className="eco-hero-orb orb-2" />
        <div className="eco-badge">🌿 Sustainable Waste Management Marketplace</div>
        <h1>
          Turn Recyclable Waste Into{" "}
          <span className="eco-gradient-text">Green Value</span>
        </h1>
        <p>
          Connect directly with certified recyclers, scrap buyers, and
          eco-conscious sellers to build a cleaner, zero-waste future.
        </p>
        <div className="eco-hero-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={() => navigate("/buy")}
          >
            Browse Materials
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate("/sell")}
          >
            Sell Recyclables
          </button>
          <button
            type="button"
            className="btn-outline"
            onClick={() => navigate("/MapWithSearch")}
          >
            Find Scrap Shops
          </button>
        </div>
      </section>

      <div className="slider" id="slider">
        <Slider />
      </div>

      <section className="impact-strip" aria-label="Sustainability Highlights">
        {impactItems.map((item, idx) => (
          <div className="impact-card" key={idx}>
            <div className="impact-icon">{item.icon}</div>
            <div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="main" id="main">
        <Bsm />
      </div>

      <section className="materials-section">
        <h2>Materials We Help Recycle</h2>
        <p className="materials-subtitle">
          Select a category to explore available recyclable listings
        </p>
        <div className="materials-grid">
          {materialCategories.map((cat, idx) => (
            <button
              type="button"
              className="material-pill-card"
              key={idx}
              onClick={() => navigate("/buy")}
            >
              <div className="material-emoji">{cat.emoji}</div>
              <h4>{cat.name}</h4>
              <span>{cat.tag}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="about" id="about">
        <About />
      </div>

      <h1 className="h1">Contact Us</h1>
      <div className="contact" id="contact">
        <Contact />
      </div>

      <Footer />
    </div>
  );
}

export default Home;
