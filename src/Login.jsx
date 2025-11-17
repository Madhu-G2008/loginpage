import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [role, setRole] = useState("user");
  const [name, setName] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    if (role === "user") navigate("/user");
    else navigate("/admin");
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="title">Login</h1>

        <form onSubmit={handleLogin}>
          <label>Name:</label>
          <input
            type="text"
            placeholder="Enter name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Password:</label>
          <input
            type="password"
            placeholder="Enter password"
            required
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />

          <label>Select Role:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button className="login-btn" type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
