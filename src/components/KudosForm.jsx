import React, { useState } from "react";
import axios from "axios";
import "./KudosForm.css";
const KudosForm = ({ socket }) => {
const [message, setMessage] = useState("");

const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const res = await axios.post(
      "http://localhost:5000/api/kudos",
      { message },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    socket.emit("new_kudos", res.data);

    setMessage("");
  };

  return (
    <div className="kudos-form-wrapper">
      <div className="kudos-form-container">
        <h2>Give Kudos 🎉</h2>

        <form onSubmit={handleSubmit} className="kudos-form">
          <input 
            type="text" 
            placeholder="Write a kudos..." 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
};

export default KudosForm;
