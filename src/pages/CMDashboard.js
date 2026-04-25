import React, { useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { useApp } from "../context/AppContext";
import Navbar from "../components/Navbar";
import "../styles/cmdashboard.css";

ChartJS.register(ArcElement, Tooltip, Legend);

const statusColors = { Pending: "#f59e0b", Viewed: "#3b82f6" };

export default function CMDashboard() {
  const { problems, deleteProblem } = useApp();
  const [filterDistrict, setFilterDistrict] = useState("All");
  const [filterStatus, setFilterStatus]     = useState("All");

  const districts = ["All", ...new Set(problems.map((p) => p.district))];

  const filtered = problems.filter((p) => {
    const matchDistrict = filterDistrict === "All" || p.district === filterDistrict;
    const matchStatus   = filterStatus   === "All" || p.status   === filterStatus;
    return matchDistrict && matchStatus;
  });

  const counts = {
    Pending: problems.filter((p) => p.status === "Pending").length,
    Viewed:  problems.filter((p) => p.status === "Viewed").length,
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
    <div className="cmd-bg">
      <Navbar title="⭐ CM Dashboard" />
      <div className="cmd-container">
        <h2 className="cmd-title">State-Wide Feedback Overview</h2>

        {/* Stat Cards */}
        <div className="cmd-stats">
          {Object.entries(counts).map(([status, count]) => (
            <div key={status} className="cmd-stat-card" style={{ borderTop: `4px solid ${statusColors[status]}` }}>
              <span className="cmd-stat-count" style={{ color: statusColors[status] }}>{count}</span>
              <span className="cmd-stat-label">{status}</span>
            </div>
          ))}
          <div className="cmd-stat-card" style={{ borderTop: "4px solid #6C63FF" }}>
            <span className="cmd-stat-count" style={{ color: "#6C63FF" }}>{problems.length}</span>
            <span className="cmd-stat-label">Total</span>
          </div>
        </div>

        {/* Chart */}
        <div className="cmd-chart-card">
          <h3 className="cmd-section-title">Problem Status Distribution</h3>
          {problems.length === 0 ? (
            <div className="cmd-empty">📭 No problems submitted yet across Tamil Nadu.</div>
          ) : (
            <div className="cmd-chart-wrap">
              <Pie data={chartData} options={chartOptions} />
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="cmd-filters">
          <div className="cmd-filter-group">
            <label className="cmd-filter-label">District</label>
            <select
              className="cmd-filter-select"
              value={filterDistrict}
              onChange={(e) => setFilterDistrict(e.target.value)}
            >
              {districts.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="cmd-filter-group">
            <label className="cmd-filter-label">Status</label>
            <select
              className="cmd-filter-select"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              {["All", "Pending", "Viewed"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <span className="cmd-filter-count">
            Showing {filtered.length} of {problems.length} problems
          </span>
        </div>

        {/* Problems Table */}
        <div className="cmd-table-card">
          <h3 className="cmd-section-title">All Problems</h3>
          {filtered.length === 0 ? (
            <div className="cmd-empty">📭 No problems match the selected filters.</div>
          ) : (
            <div className="cmd-table-wrap">
              <table className="cmd-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>District</th>
                    <th>City</th>
                    <th>Submitted By</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Feedback</th>
                    <th>Submitted At</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p, i) => (
                    <tr key={p.id}>
                      <td>{i + 1}</td>
                      <td>{p.district}</td>
                      <td>{p.city}</td>
                      <td className="cmd-email">{p.createdBy}</td>
                      <td className="cmd-desc">{p.description}</td>
                      <td>
                        <span className="cmd-badge" style={{ background: statusColors[p.status] }}>
                          {p.status}
                        </span>
                      </td>
                      <td className="cmd-feedback">
                        {p.feedback
                          ? <span className="cmd-feedback-stars">{"★".repeat(p.feedback.rating)}{"☆".repeat(5 - p.feedback.rating)}</span>
                          : <span className="cmd-no-feedback">—</span>
                        }
                      </td>
                      <td className="cmd-time">{p.createdAt}</td>
                      <td>
                        <button
                          className="cmd-delete-btn"
                          onClick={() => deleteProblem(p.id)}
                        >
                          🗑 Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
