import React, { useState } from "react";
import "./AdminDashboard.css";
import KudosForm from "../components/KudosFeed.jsx";
import KudosFeed from "../components/KudosFeed";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

const AdminDashboard = () => {
  // Sample tickets data
  const [studentTickets] = useState([
    { id: 1, student: "Alice", title: "Cannot access lab", status: "Pending" },
    { id: 2, student: "Bob", title: "Project submission issue", status: "Resolved" },
  ]);

  const [mentorTickets] = useState([
    { id: 1, mentor: "Sarah", title: "Review pending tickets", status: "Pending" },
    { id: 2, mentor: "John", title: "Feedback for students", status: "Resolved" },
  ]);

  return (
    <div className="admin-dashboard-container">
      <div className="dashboard-card">
        <h2 className="dashboard-title">Admin Dashboard</h2>
        <p className="dashboard-subtitle">View and manage all tickets and activity</p>

        {/* Stats */}
        <div className="stats-row">
          <div className="stat-box">
            <h3>{studentTickets.length + mentorTickets.length}</h3>
            <p>Total Tickets</p>
          </div>
          <div className="stat-box">
            <h3>{studentTickets.filter(t => t.status === "Pending").length + mentorTickets.filter(t => t.status === "Pending").length}</h3>
            <p>Pending Tickets</p>
          </div>
          <div className="stat-box">
            <h3>{studentTickets.filter(t => t.status === "Resolved").length + mentorTickets.filter(t => t.status === "Resolved").length}</h3>
            <p>Resolved Tickets</p>
          </div>
        </div>

        {/* Student Tickets */}
        <div className="ticket-section">
          <h3>Student Tickets</h3>
          {studentTickets.map((ticket) => (
            <div key={ticket.id} className="ticket-card">
              <h4>{ticket.title}</h4>
              <p><strong>Student:</strong> {ticket.student}</p>
              <span className={`status-badge ${ticket.status === "Resolved" ? "resolved" : "pending"}`}>
                {ticket.status}
              </span>
            </div>
          ))}
        </div>

        {/* Mentor Tickets */}
        <div className="ticket-section">
          <h3>Mentor Tickets</h3>
          {mentorTickets.map((ticket) => (
            <div key={ticket.id} className="ticket-card">
              <h4>{ticket.title}</h4>
              <p><strong>Mentor:</strong> {ticket.mentor}</p>
              <span className={`status-badge ${ticket.status === "Resolved" ? "resolved" : "pending"}`}>
                {ticket.status}
              </span>
            </div>
          ))}
        </div>

        {/* Combined Activity Feed */}
        <div className="activity-section">
          <h3>Recent Activity</h3>
          <div className="activity-card">
            <p><strong>Alice</strong> submitted a new ticket</p>
            <small>Today • 12:30 PM</small>
          </div>
          <div className="activity-card">
            <p><strong>John</strong> marked a ticket as Resolved</p>
            <small>Yesterday • 4:10 PM</small>
          </div>
          <div className="activity-card">
            <p><strong>Mentor Sarah</strong> added feedback</p>
            <small>Yesterday • 2:20 PM</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
