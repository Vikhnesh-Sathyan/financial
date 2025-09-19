import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";

function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // REGISTER
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5001/api/users/register", formData);
      alert("✅ Registered successfully! Now login.");
      setIsLogin(true);
    } catch (err) {
      alert(err.response?.data?.msg || "Error registering");
    }
  };

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5001/api/users/login", {
        email: formData.email,
        password: formData.password,
      });

      // Save JWT + user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.msg || "Error logging in");
    }
  };

  return (
    <div className="auth-container">
      {/* Left Section */}
      <div className="auth-left">
        <h1>Materio</h1>
        <img src="/log.svg" alt="Illustration" />
      </div>

      {/* Right Section */}
      <div className="auth-right">
        {isLogin ? (
          <>
            <h2>Welcome Back 👋</h2>
            <form onSubmit={handleLogin}>
              <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
              <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
              <button type="submit" className="auth-btn">LOGIN</button>
            </form>
            <p>
              New on our platform?{" "}
              <button className="link-btn" onClick={() => setIsLogin(false)}>
                Create an account
              </button>
            </p>
          </>
        ) : (
          <>
            <h2>Create an Account 🚀</h2>
            <form onSubmit={handleRegister}>
              <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
              <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
              <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
              <button type="submit" className="auth-btn">REGISTER</button>
            </form>
            <p>
              Already have an account?{" "}
              <button className="link-btn" onClick={() => setIsLogin(true)}>Login</button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default AuthPage;
