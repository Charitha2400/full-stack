import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [role, setRole] = useState("Citizen");
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("role", role);
    navigate("/dashboard");
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="Citizen">Citizen</option>
        <option value="Politician">Politician</option>
        <option value="Admin">Admin</option>
        <option value="Moderator">Moderator</option>
      </select>

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;