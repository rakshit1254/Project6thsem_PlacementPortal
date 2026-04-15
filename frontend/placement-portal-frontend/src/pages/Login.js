import { useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";
import "../styles/auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/users/login", {
        email,
        password,
      });

      localStorage.setItem("user", JSON.stringify(res.data));

      if (res.data.role === "COMPANY") {
        navigate("/company-dashboard");
      } else {
        navigate("/dashboard");
      }

    } catch (error) {
      alert("Login Failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-title">Placement Portal</div>

        <input
          type="email"
          placeholder="Enter Email"
          className="auth-input"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="auth-input"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={handleLogin}>
          Login
        </button>

        <span
          className="auth-link"
          onClick={() => navigate("/register")}
        >
          Don't have an account? Register
        </span>

      </div>
    </div>
  );
}

export default Login;