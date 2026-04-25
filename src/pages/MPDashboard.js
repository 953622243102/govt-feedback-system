import React from "react";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import MP_CREDENTIALS from "../data/credentials";
import "../styles/mpdashboard.css";

const statusColors = { Pending: "#f59e0b", Viewed: "#3b82f6" };

export default function MPDashboard() {
  const { problems, mpMarkViewed } = useApp();
  const { auth }                   = useAuth();

  // city is stored in auth at login time — no local lookup needed
  const assignedCity = auth?.city;
  const mpInfo       = assignedCity ? MP_CREDENTIALS[auth.email] : null;
  const cityProblems = assignedCity
    ? problems.filter((p) => p.city === assignedCity)
    : [];

  const counts = {
    Pending: cityProblems.filter((p) => p.status === "Pending").length,
    Viewed:  cityProblems.filter((p) => p.status === "Viewed").length,
  };

  return (
    <div className="mpd-bg">
      <Navbar title="🏛️ MP Dashboard" />
      <div className="mpd-container">

        {/* MP Profile Banner */}
        <div className="mpd-banner">
          <div className="mpd-banner-avatar">🏛️</div>
          <div>
            <h2 className="mpd-banner-name">{mpInfo?.name || auth?.email}</h2>
            <p className="mpd-banner-meta">
              {mpInfo?.party} · {assignedCity}
            </p>
            <span className="mpd-banner-badge">Member of Parliament</span>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="mpd-stats">
          {Object.entries(counts).map(([status, count]) => (
            <div key={status} className="mpd-stat-card" style={{ borderTop: `4px solid ${statusColors[status]}` }}>
              <span className="mpd-stat-count" style={{ color: statusColors[status] }}>{count}</span>
              <span className="mpd-stat-label">{status}</span>
            </div>
          ))}
          <div className="mpd-stat-card" style={{ borderTop: "4px solid #6C63FF" }}>
            <span className="mpd-stat-count" style={{ color: "#6C63FF" }}>{cityProblems.length}</span>
            <span className="mpd-stat-label">Total</span>
          </div>
        </div>

        {/* Problems List */}
        <div className="mpd-section">
          <h3 className="mpd-section-title">
            Problems from {assignedCity} ({cityProblems.length})
          </h3>

          {cityProblems.length === 0 ? (
            <div className="mpd-empty">
              📭 No problems found for <strong>{assignedCity}</strong>.
            </div>
          ) : (
            cityProblems.map((p) => (
              <div key={p.id} className="mpd-card">
                <div className="mpd-card-header">
                  <div className="mpd-card-meta">
                    <span className="mpd-card-id">#{p.id.toString().slice(-4)}</span>
                    <span className="mpd-card-city">📍 {p.city}, {p.district}</span>
                    <span className="mpd-card-user">👤 {p.createdBy}</span>
                  </div>
                  <span className="mpd-status-badge" style={{ background: statusColors[p.status] }}>
                    {p.status}
                  </span>
                </div>
                <p className="mpd-card-desc">{p.description}</p>
                <div className="mpd-card-footer">
                  <span className="mpd-card-time">🕐 {p.createdAt}</span>
                  {p.status === "Pending" ? (
                    <button className="mpd-viewed-btn" onClick={() => mpMarkViewed(p.id)}>
                      ✅ Mark as Viewed
                    </button>
                  ) : (
                    <span className="mpd-done-tag">✔ Viewed</span>
                  )}
                  {p.feedback && (
                    <span className="mpd-feedback-tag">
                      ⭐ {p.feedback.rating}/5
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
