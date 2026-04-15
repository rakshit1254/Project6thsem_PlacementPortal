import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/auth.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("STUDENT");

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/users/register", {
        name,
        email,
        password,
        role,
      });

      alert("Registration Successful");
      navigate("/");

    } catch (error) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-title">Placement Portal</div>

        <input
          placeholder="Name"
          className="auth-input"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="auth-input"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="auth-input"
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          className="auth-input"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="STUDENT">Student</option>
          <option value="COMPANY">Company</option>
        </select>

        <button className="auth-btn" onClick={handleRegister}>
          Register
        </button>

        <span
          className="auth-link"
          onClick={() => navigate("/")}
        >
          Already have an account? Login
        </span>

      </div>
    </div>
  );
}

export default Register;