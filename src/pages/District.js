import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import locations from "../data/locations";
import "../styles/district.css";

const districtColors = ["#6C63FF", "#FF6584", "#43B89C", "#F7971E", "#2193b0", "#cc2b5e", "#42275a", "#11998e"];

export default function District() {
  const { setDistrict } = useApp();
  const { auth }        = useAuth();
  const navigate        = useNavigate();

  function handleSelect(d) {
    setDistrict(d);
    navigate("/city");
  }

  return (
    <div className="district-bg">
      <Navbar />
      <div className="district-container">
        <p className="district-welcome">Welcome, {auth?.email} 👋</p>
        <h2 className="district-title">Select Your District</h2>
        <p className="district-sub">Choose the district you want to submit feedback for</p>
        <div className="district-grid">
          {Object.keys(locations).map((d, i) => (
            <button
              key={d}
              className="district-card"
              style={{ background: `linear-gradient(135deg, ${districtColors[i % districtColors.length]}, ${districtColors[(i + 1) % districtColors.length]})` }}
              onClick={() => handleSelect(d)}
            >
              <span className="district-icon">📍</span>
              <span className="district-name">{d}</span>
              <span className="district-count">{locations[d].length} cities</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
