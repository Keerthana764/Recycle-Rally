import { useEffect, useState } from "react";
import "./slider.css";

const slides = [
  {
    url: "/slider-1.jpg",
    title: "Turn Waste Into Value",
    subtitle: "Connect with verified buyers and sellers across the circular economy.",
  },
  {
    url: "/slider-2.jpg",
    title: "Smart & Sustainable Recycling",
    subtitle: "Responsible segregation and direct material trading for a cleaner future.",
  },
  {
    url: "/slider-3.jpg",
    title: "Community-Driven Impact",
    subtitle: "Trade plastic, paper, glass, and metal scrap effortlessly.",
  },
];

function Slider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="hero-slider">
      <div
        className="hero-slider-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div className="hero-slide" key={idx}>
            <img src={slide.url} alt={slide.title} />
            <div className="hero-slide-overlay">
              <div className="hero-slide-caption">
                <h2>{slide.title}</h2>
                <p>{slide.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="hero-nav-btn prev"
        aria-label="Previous slide"
        onClick={prevSlide}
      >
        ‹
      </button>
      <button
        type="button"
        className="hero-nav-btn next"
        aria-label="Next slide"
        onClick={nextSlide}
      >
        ›
      </button>

      <div className="hero-dots">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            className={`hero-dot ${idx === current ? "active" : ""}`}
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => setCurrent(idx)}
          />
        ))}
      </div>
    </div>
  );
}

export default Slider;
