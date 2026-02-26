import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role === "Citizen") navigate("/citizen");
    else if (role === "Politician") navigate("/politician");
    else if (role === "Admin") navigate("/admin");
    else if (role === "Moderator") navigate("/moderator");
    else navigate("/");
  }, [navigate]);

  return <h2>Loading...</h2>;
}

export default Dashboard;