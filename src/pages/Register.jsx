import React, { useState } from "react";
import "./Register.css";
import axios from "axios";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Employee");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/auth/register", {
      name,
      email,
      role,
      password,
    });

    alert("Registered successfully!");
    window.location.href = "/";
  };

  return (
    <div className="reg-container">
      <div className="reg-card">
        <h2 className="reg-title">Create Account</h2>
        <p className="reg-subtitle">Join Atmos & improve employee experience</p>

        <form onSubmit={handleSubmit} className="reg-form">
          <input
            type="text"
            placeholder="Full Name"
            className="input-box"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email address"
            className="input-box"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <select className="input-box" value={role} onChange={(e) => setRole(e.target.value)}>
            <option>Employee</option>
            <option>Manager</option>
            <option>Admin</option>
          </select>

          <input
            type="password"
            placeholder="Password"
            className="input-box"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="reg-btn">Register</button>
        </form>

        <a className="switch-link" href="/">
          Already have an account? Login
        </a>
      </div>
    </div>
  );
};

export default Register;
