import React from "react";
import { useNavigate } from "react-router-dom";
import { FaSeedling, FaChartLine, FaUsers, FaRecycle } from "react-icons/fa";
import "./about.css";

const pillars = [
  {
    icon: <FaRecycle />,
    title: "Responsible Disposal",
    desc: "Trade metal scrap, plastic, paper, and glass directly with verified recyclers.",
  },
  {
    icon: <FaChartLine />,
    title: "Actionable Insights",
    desc: "Clear listings and reports that help users make informed sustainability choices.",
  },
  {
    icon: <FaUsers />,
    title: "Community & Education",
    desc: "Blog guides and local scrap-shop discovery to empower everyday recycling.",
  },
  {
    icon: <FaSeedling />,
    title: "Cleaner Tamil Nadu",
    desc: "Reducing landfill waste and fostering a greener, circular economy together.",
  },
];

function About() {
  const navigate = useNavigate();

  return (
    <div className="about-inner">
      <div className="about-header">
        <div className="about-badge">🌍 Our Mission &amp; Vision</div>
        <h1>About Us</h1>
        <h2>RECYCLE RALLY</h2>
        <h3>PLATFORM THAT CONNECTS BUYERS AND SELLERS</h3>
      </div>

      <div className="about-grid">
        <div className="about-story-card">
          <div>
            <p style={{ marginBottom: "16px" }}>
              Recycle Rally is a dedicated step toward promoting sustainable
              waste management and recycling practices in Tamil Nadu. By
              providing an easy-to-use marketplace, it connects individuals and
              businesses to trade recyclables like metal scrap, plastic, and
              glass—encouraging responsible disposal and resource recovery.
            </p>
            <p>
              Beyond simplifying buying and selling, our platform empowers users
              with educational blog resources and local scrap-shop mapping. With
              strong community participation, Recycle Rally helps build a
              cleaner, greener, and more sustainable future.
            </p>
          </div>
          <div className="about-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => navigate("/buy")}
            >
              Explore Materials
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate("/sell")}
            >
              Sell Material
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={() => navigate("/blog")}
            >
              Read Our Blog
            </button>
          </div>
        </div>

        <div className="about-pillars">
          {pillars.map((item, idx) => (
            <div className="about-pillar-card" key={idx}>
              <div className="about-pillar-icon">{item.icon}</div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
