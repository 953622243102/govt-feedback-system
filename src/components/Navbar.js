import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";

const roleColors = {
  "User": { bg: "#6C63FF", label: "👤 User" },
  "MP":   { bg: "#0ea5e9", label: "🏛️ MP" },
  "CM":   { bg: "#f59e0b", label: "⭐ CM" },
};

export default function Navbar({ title }) {
  const { auth, logout } = useAuth();
  const navigate         = useNavigate();
  const roleInfo         = roleColors[auth?.role] || { bg: "#64748b", label: auth?.role };

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <span className="navbar-title">{title || "🏛️ Govt Feedback System"}</span>
      <div className="navbar-right">
        {auth && (
          <>
            <span className="navbar-role" style={{ background: roleInfo.bg }}>
              {roleInfo.label}
            </span>
            <span className="navbar-email">{auth.email}</span>
          </>
        )}
        <button className="navbar-logout" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
