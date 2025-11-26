import React, { useState } from "react";
import "./ManagerDashboard.css";
import KudosForm from "../components/KudosForm";
import KudosFeed from "../components/KudosFeed";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

const ManagerDashboard = () => {
  const [filter, setFilter] = useState("All");

  const tickets = [
    { id: 1, student: "Alice", title: "Cannot access lab", status: "Pending" },
    { id: 2, student: "Bob", title: "Project submission issue", status: "Resolved" },
    { id: 3, student: "Sarah", title: "Login problem", status: "Pending" },
    { id: 4, student: "John", title: "Bug in code", status: "Resolved" },
  ];

  const filteredTickets =
    filter === "All" ? tickets : tickets.filter((t) => t.status === filter);

  return (
    <div className="manager-dashboard-container">
      <div className="dashboard-card">
        <h2 className="dashboard-title">Mentor Dashboard</h2>
        <p className="dashboard-subtitle">Manage student tickets and activity</p>
        <div className="stats-row">
          <div className="stat-box">
            <h3>{tickets.length}</h3>
            <p>Total Tickets</p>
          </div>
          <div className="stat-box">
            <h3>{tickets.filter(t => t.status === "Pending").length}</h3>
            <p>Pending Tickets</p>
          </div>
          <div className="stat-box">
            <h3>{tickets.filter(t => t.status === "Resolved").length}</h3>
            <p>Resolved Tickets</p>
          </div>
        </div>
        <div className="filter-row">
          {["All", "Pending", "Resolved"].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="ticket-table">
          {filteredTickets.length === 0 && <p>No tickets in this category</p>}
          {filteredTickets.map((ticket) => (
            <div key={ticket.id} className="ticket-card">
              <h4>{ticket.title}</h4>
              <p><strong>Student:</strong> {ticket.student}</p>
              <span
                className={`status-badge ${
                  ticket.status === "Resolved" ? "resolved" : "pending"
                }`}
              >
                {ticket.status}
              </span>
            </div>
          ))}
        </div>
        <div className="activity-section">
          <h3>Recent Activity</h3>
          <div className="activity-card">
            <p><strong>Alice</strong> submitted a new ticket</p>
            <small>Today • 12:30 PM</small>
          </div>
          <div className="activity-card">
            <p><strong>John</strong> ticket marked as Resolved</p>
            <small>Yesterday • 4:10 PM</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
