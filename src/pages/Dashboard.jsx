import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import socket from "../socket/socket";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [kudosFeed, setKudosFeed] = useState([]);

  useEffect(() => {
    // Join global room
    socket.emit("joinRoom", { room: "company-feed" });

    // Listen for kudos
    socket.on("newKudos", (data) => {
      setKudosFeed((prev) => [data, ...prev]);
    });

    return () => {
      socket.off("newKudos");
    };
  }, []);

  return (
    <div className="dashboard">
      <header>
        <h2>Welcome, {user?.name}</h2>
        <button onClick={logout}>Logout</button>
      </header>

      <section className="feed">
        <h3>Live Kudos Feed</h3>

        {kudosFeed.length === 0 && <p>No kudos yet...</p>}

        {kudosFeed.map((k) => (
          <div key={k.id} className="kudos-card">
            <p><strong>{k.from}</strong> → {k.to}</p>
            <p>{k.message}</p>
            <small>{new Date(k.createdAt).toLocaleString()}</small>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Dashboard;
