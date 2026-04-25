import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import MP_CREDENTIALS, { CM_EMAIL } from "../data/credentials";
import "../styles/login.css";

const roleRoutes = { User: "/district", MP: "/mp-dashboard", CM: "/cm-dashboard" };

// Show only first 4 MP emails as hints
const MP_HINT_EMAILS = Object.keys(MP_CREDENTIALS).slice(0, 4);

export default function Login() {
  const [email, setEmail]     = useState("");
  const [role, setRole]       = useState("User");
  const [error, setError]     = useState("");
  const [showHint, setShowHint] = useState(false);
  const { login }             = useAuth();
  const navigate              = useNavigate();

  function validate() {
    if (!email.trim() || !email.includes("@")) {
      return "Please enter a valid email address.";
    }
    if (role === "CM" && email.trim().toLowerCase() !== CM_EMAIL) {
      return `CM login requires the official email: ${CM_EMAIL}`;
    }
    if (role === "MP" && !MP_CREDENTIALS[email.trim().toLowerCase()]) {
      return "This email is not registered as an MP. Use a valid MP email.";
    }
    return null;
  }

  function handleLogin(e) {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }

    const normalizedEmail = email.trim().toLowerCase();
    const city = role === "MP" ? MP_CREDENTIALS[normalizedEmail].city : null;
    login(normalizedEmail, role, city);
    navigate(roleRoutes[role]);
  }

  return (
    <div className="login-bg">
      <div className="login-card">
        <div className="login-logo">🏛️</div>
        <h1 className="login-title">Government Feedback System</h1>
        <p className="login-subtitle">Tamil Nadu Citizen Portal</p>

        <form onSubmit={handleLogin} className="login-form">
          <label className="login-label">Login As</label>
          <select
            className="login-input login-select"
            value={role}
            onChange={(e) => { setRole(e.target.value); setError(""); setEmail(""); }}
          >
            <option value="User">👤 User (Public)</option>
            <option value="MP">🏛️ MP (Member of Parliament)</option>
            <option value="CM">⭐ CM (Chief Minister)</option>
          </select>

          <label className="login-label">Email Address</label>
          <input
            type="email"
            className="login-input"
            placeholder={
              role === "CM" ? CM_EMAIL :
              role === "MP" ? "e.g. dayanidhi@mp.gov" :
              "you@example.com"
            }
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
          />

          {error && <p className="login-error">⚠ {error}</p>}

          <button type="submit" className="login-btn">Login →</button>
        </form>

        {/* Credentials hint panel */}
        <div className="login-hint-toggle" onClick={() => setShowHint((v) => !v)}>
          {showHint ? "▲ Hide" : "▼ Show"} test credentials
        </div>
        {showHint && (
          <div className="login-hint-box">
            <div className="login-hint-section">
              <span className="login-hint-role user-role">👤 User</span>
              <span className="login-hint-val">Any valid email</span>
            </div>
            <div className="login-hint-section">
              <span className="login-hint-role cm-role">⭐ CM</span>
              <span className="login-hint-val">{CM_EMAIL}</span>
            </div>
            <div className="login-hint-section mp-section">
              <span className="login-hint-role mp-role">🏛️ MP (sample)</span>
              <div className="login-hint-mp-list">
                {MP_HINT_EMAILS.map((em) => (
                  <span
                    key={em}
                    className="login-hint-chip"
                    onClick={() => { setEmail(em); setRole("MP"); setError(""); }}
                  >
                    {em}
                    <small> → {MP_CREDENTIALS[em].city}</small>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        <p className="login-note">No password required · Role-based access control</p>
      </div>
    </div>
  );
}
