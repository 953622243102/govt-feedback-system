import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import mpData from "../data/mpData";
import "../styles/mp.css";

const statusColors = { Pending: "#f59e0b", Viewed: "#3b82f6" };

function StarRating({ value, onChange }) {
  return (
    <div className="star-row">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          className={`star-btn ${s <= value ? "star-filled" : "star-empty"}`}
          onClick={() => onChange(s)}
        >
          ★
        </button>
      ))}
      <span className="star-label">{value ? `${value} / 5` : "Select rating"}</span>
    </div>
  );
}

function FeedbackForm({ problemId }) {
  const { submitFeedback } = useApp();
  const [rating, setRating]   = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError]     = useState("");
  const [done, setDone]       = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!rating) { setError("Please select a star rating."); return; }
    submitFeedback(problemId, rating, comment.trim());
    setDone(true);
  }

  if (done) {
    return <p className="feedback-submitted">✅ Feedback submitted. Thank you!</p>;
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <p className="feedback-title">📝 Leave Your Feedback</p>
      <StarRating value={rating} onChange={(v) => { setRating(v); setError(""); }} />
      <textarea
        className="feedback-textarea"
        rows={2}
        placeholder="Optional comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      {error && <p className="feedback-error">{error}</p>}
      <button type="submit" className="feedback-submit-btn">Submit Feedback</button>
    </form>
  );
}

export default function MP() {
  const { district, city, problems, addProblem } = useApp();
  const { auth }    = useAuth();
  const navigate    = useNavigate();
  const [text, setText]       = useState("");
  const [error, setError]     = useState("");
  const [success, setSuccess] = useState(false);

  const mp = mpData[city] || { name: "Unknown MP", party: "N/A" };

  function handlePost(e) {
    e.preventDefault();
    if (!text.trim()) { setError("Please describe your problem."); return; }
    addProblem(text.trim(), auth?.email);
    setText("");
    setError("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  }

  const myProblems = problems.filter(
    (p) => p.city === city && p.createdBy === auth?.email
  );

  return (
    <div className="mp-bg">
      <Navbar />
      <div className="mp-container">
        <button className="mp-back" onClick={() => navigate("/city")}>← Back</button>

        {/* MP Info Card */}
        <div className="mp-card">
          <div className="mp-avatar">👤</div>
          <div>
            <h2 className="mp-name">{mp.name}</h2>
            <p className="mp-meta">{mp.party} · {city}, {district}</p>
            <span className="mp-badge">Member of Parliament</span>
          </div>
        </div>

        {/* Submit Problem Form */}
        <div className="mp-form-card">
          <h3 className="mp-form-title">Submit Your Problem</h3>
          <form onSubmit={handlePost}>
            <textarea
              className="mp-textarea"
              rows={4}
              placeholder="Describe your problem or concern in detail..."
              value={text}
              onChange={(e) => { setText(e.target.value); setError(""); }}
            />
            {error   && <p className="mp-error">{error}</p>}
            {success && <p className="mp-success">✅ Problem posted successfully!</p>}
            <div className="mp-form-actions">
              <button type="submit" className="mp-submit-btn">Post Problem</button>
              <button type="button" className="mp-dashboard-btn" onClick={() => navigate("/dashboard")}>
                📊 My Dashboard
              </button>
            </div>
          </form>
        </div>

        {/* Problems List */}
        {myProblems.length === 0 ? (
          <p className="mp-no-problems">📭 No problems submitted yet for {city}.</p>
        ) : (
          <div className="mp-problems">
            <h3 className="mp-problems-title">Your Submitted Problems ({myProblems.length})</h3>
            {myProblems.map((p) => (
              <div key={p.id} className="mp-problem-card">
                <div className="mp-problem-header">
                  <span className="mp-problem-id">#{p.id.toString().slice(-4)}</span>
                  <span className="mp-status-badge" style={{ background: statusColors[p.status] }}>
                    {p.status}
                  </span>
                </div>
                <p className="mp-problem-desc">{p.description}</p>
                <span className="mp-problem-time">🕐 {p.createdAt}</span>

                {/* Feedback section — only when Viewed and no feedback yet */}
                {p.status === "Viewed" && p.feedback === null && (
                  <FeedbackForm problemId={p.id} />
                )}

                {/* Show submitted feedback */}
                {p.feedback && (
                  <div className="feedback-display">
                    <span className="feedback-display-stars">
                      {"★".repeat(p.feedback.rating)}{"☆".repeat(5 - p.feedback.rating)}
                    </span>
                    {p.feedback.comment && (
                      <p className="feedback-display-comment">"{p.feedback.comment}"</p>
                    )}
                    <span className="feedback-display-time">Submitted: {p.feedback.submittedAt}</span>
                  </div>
                )}

                {/* Pending — waiting for MP to view */}
                {p.status === "Pending" && (
                  <p className="mp-awaiting">⏳ Awaiting review by MP</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
