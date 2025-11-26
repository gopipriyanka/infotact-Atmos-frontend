import React, { useState } from "react";
import "./EmployeeDashboard.css";
import KudosForm from "../components/KudosForm.jsx";
import KudosFeed from "../components/KudosFeed.jsx";
import io from "socket.io-client";

const socket = io("http://localhost:5000");
const EmployeeDashboard = () => {
  const [tickets, setTickets] = useState([
    { id: 1, title: "Cannot access lab resources", status: "Pending" },
    { id: 2, title: "Issue with project submission", status: "Resolved" },
  ]);

  const [newTicket, setNewTicket] = useState({
    title: "",
    description: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTicket({ ...newTicket, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTicket.title || !newTicket.description) {
      alert("Please fill all fields");
      return;
    }
    const ticket = {
      id: tickets.length + 1,
      title: newTicket.title,
      description: newTicket.description,
      status: "Pending",
    };
    setTickets([ticket, ...tickets]);
    setNewTicket({ title: "", description: "" });
  };

  return (
    <div className="employee-dashboard-container">
      <div className="dashboard-card">
        <h2 className="dashboard-title">Student Dashboard</h2>
        <p className="dashboard-subtitle">Submit and track your tickets</p>
        <form className="ticket-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Ticket Title"
            value={newTicket.title}
            onChange={handleInputChange}
            className="input-box"
          />
          <textarea
            name="description"
            placeholder="Describe your issue"
            value={newTicket.description}
            onChange={handleInputChange}
            className="input-box textarea-box"
          />
          <button type="submit" className="submit-btn">
            Submit Ticket
          </button>
        </form>
        <div className="ticket-status-section">
          <h3>My Tickets</h3>
          {tickets.length === 0 && <p>No tickets submitted yet</p>}
          {tickets.map((ticket) => (
            <div key={ticket.id} className="ticket-card">
              <h4>{ticket.title}</h4>
              <p>{ticket.description}</p>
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
            <p><strong>Mentor</strong> replied to your ticket</p>
            <small>Today • 12:30 PM</small>
          </div>
          <div className="activity-card">
            <p><strong>Alice</strong> gave you a kudos</p>
            <small>Yesterday • 10:15 AM</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
