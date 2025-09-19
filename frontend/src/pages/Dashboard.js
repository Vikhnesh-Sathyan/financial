import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("user");
  let user = null;

  try {
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    user = null;
  }

  useEffect(() => {
    console.log("User from localStorage:", user);
    if (!user) {
      navigate("/"); // 👈 go back to login if no user
    }
  }, [user, navigate]);

  if (!user) return <p>Redirecting...</p>;

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/"); // 👈 back to login after logout
  };

  return (
    <div>
      <h1>Welcome, {user.name} 🎉</h1>
      <p>Email: {user.email}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;
