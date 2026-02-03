import React from "react";
import { useNavigate } from "react-router-dom";
import "./photo.css";

export default function Photo() {
  const navigate = useNavigate();

  const images = [
    "/ravi.jpg",
    "/shuchi.jpg",
    "/ashwin.jpg",
    "/kriti.jpg",
    "/jitendra.jpg",
  ];

  return (
    <section className="photo-page">
      <div className="photo-hero">
        <h1>Photo Gallery</h1>
        <p>Moments from our special day — enjoy the gallery.</p>
        <button className="back-home" onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>

      <div className="photo-grid">
        {images.map((src, i) => (
          <div className="photo-card" key={i}>
            <img src={src} alt={`wedding-${i}`} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
}
