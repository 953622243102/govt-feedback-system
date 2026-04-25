import React from "react";
import { useNavigate } from "react-router-dom";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

ChartJS.register(ArcElement, Tooltip, Legend);

const statusColors = { Pending: "#f59e0b", Viewed: "#3b82f6" };

export default function Dashboard() {
  const { problems } = useApp();
  const { auth }     = useAuth();
  const navigate     = useNavigate();

  // User sees only their own problems
  const myProblems = problems.filter((p) => p.createdBy === auth?.email);

  const counts = {
    Pending: myProblems.filter((p) => p.status === "Pending").length,
    Viewed:  myProblems.filter((p) => p.status === "Viewed").length,
  };

  const chartData = {
    labels: ["Pending", "Viewed"],
    datasets: [{
      data:            [counts.Pending, counts.Viewed],
      backgroundColor: ["#f59e0b", "#3b82f6"],
      borderColor:     ["#d97706", "#2563eb"],
      borderWidth:     2,
    }],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "bottom", labels: { padding: 20, font: { size: 14 } } },
      tooltip: { callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.raw} problems` } },
    },
  };

  return (
    <div className="dash-bg">
      <Navbar />
      <div className="dash-container">
        <div className="dash-header">
          <h2 className="dash-title">📊 My Feedback Dashboard</h2>
          <button className="dash-back-btn" onClick={() => navigate("/mp")}>← Back to MP</button>
        </div>

        <div className="dash-stats">
          {Object.entries(counts).map(([status, count]) => (
            <div key={status} className="dash-stat-card" style={{ borderTop: `4px solid ${statusColors[status]}` }}>
              <span className="dash-stat-count" style={{ color: statusColors[status] }}>{count}</span>
              <span className="dash-stat-label">{status}</span>
            </div>
          ))}
          <div className="dash-stat-card" style={{ borderTop: "4px solid #6C63FF" }}>
            <span className="dash-stat-count" style={{ color: "#6C63FF" }}>{myProblems.length}</span>
            <span className="dash-stat-label">Total</span>
          </div>
        </div>

        <div className="dash-chart-card">
          <h3 className="dash-chart-title">Problem Status Distribution</h3>
          {myProblems.length === 0 ? (
            <div className="dash-empty">
              <p>📭 No problems submitted yet.</p>
              <button className="dash-go-btn" onClick={() => navigate("/mp")}>Submit a Problem</button>
            </div>
          ) : (
            <div className="dash-chart-wrap">
              <Pie data={chartData} options={chartOptions} />
            </div>
          )}
        </div>

        {myProblems.length > 0 && (
          <div className="dash-table-card">
            <h3 className="dash-chart-title">All My Submitted Problems</h3>
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>#</th><th>District</th><th>City</th>
                    <th>Description</th><th>Status</th><th>Feedback</th><th>Submitted At</th>
                  </tr>
                </thead>
                <tbody>
                  {myProblems.map((p, i) => (
                    <tr key={p.id}>
                      <td>{i + 1}</td>
                      <td>{p.district}</td>
                      <td>{p.city}</td>
                      <td className="dash-desc">{p.description}</td>
                      <td>
                        <span className="dash-badge" style={{ background: statusColors[p.status] }}>
                          {p.status}
                        </span>
                      </td>
                      <td>
                        {p.feedback
                          ? <span className="dash-feedback-stars">{"★".repeat(p.feedback.rating)}{"☆".repeat(5 - p.feedback.rating)}</span>
                          : <span className="dash-no-feedback">{p.status === "Viewed" ? "Pending feedback" : "—"}</span>
                        }
                      </td>
                      <td>{p.createdAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
