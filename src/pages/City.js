import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import Navbar from "../components/Navbar";
import locations from "../data/locations";
import "../styles/city.css";

export default function City() {
  const { district, setCity } = useApp();
  const navigate              = useNavigate();
  const cities                = locations[district] || [];

  function handleSelect(c) {
    setCity(c);
    navigate("/mp");
  }

  return (
    <div className="city-bg">
      <Navbar />
      <div className="city-container">
        <button className="city-back" onClick={() => navigate("/district")}>← Back</button>
        <h2 className="city-title">Select Your City</h2>
        <p className="city-sub">District: <strong>{district}</strong></p>
        <div className="city-list">
          {cities.map((c, i) => (
            <button
              key={c}
              className="city-item"
              style={{ animationDelay: `${i * 0.08}s` }}
              onClick={() => handleSelect(c)}
            >
              <span className="city-bullet">🏙️</span>
              <span>{c}</span>
              <span className="city-arrow">›</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
