import React, { useEffect, useState } from "react";
import axios from "axios";

const KudosFeed = ({ socket }) => {
  const [kudos, setKudos] = useState([]);

  useEffect(() => {
    // Load all kudos initially
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:5000/api/kudos", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setKudos(res.data));

    // Listen for real-time kudos
    socket.on("new_kudos", (data) => {
      setKudos((prev) => [data, ...prev]);
    });
  }, [socket]);

  return (
    <div className="kudos-feed">
      <h3>Live Kudos Feed 🎉</h3>

      {kudos.map((k) => (
        <div className="kudos-card" key={k._id}>
          <p>{k.message}</p>
          <small>By: {k.userName}</small>
        </div>
      ))}
    </div>
  );
};

export default KudosFeed;
