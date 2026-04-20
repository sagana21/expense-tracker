import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    if (!user.email || !user.password) return;

    localStorage.setItem("isLoggedIn", "true");
    navigate("/dashboard");
  };

  return (
    <div style={container}>
      <div style={card}>
        <h1 style={title}>✨ Create Account</h1>
        <p style={subtitle}>Start tracking your expenses today</p>

        <input
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
          style={input}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={user.password}
          onChange={handleChange}
          style={input}
        />

        <button onClick={handleSignup} style={btn}>
          Signup
        </button>

        <p style={{ marginTop: "15px" }}>
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>

        <Link to="/" style={{ display: "block", marginTop: "10px" }}>
          ⬅ Back Home
        </Link>
      </div>
    </div>
  );
}

/* SAME STYLES AS LOGIN */

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #dbeafe, #e0f2fe)"
};

const card = {
  width: "100%",
  maxWidth: "420px",
  padding: "40px",
  borderRadius: "20px",
  backdropFilter: "blur(20px)",
  background: "rgba(255,255,255,0.6)",
  boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
  textAlign: "center"
};

const title = {
  fontSize: "28px",
  fontWeight: "800"
};

const subtitle = {
  marginBottom: "25px",
  color: "#555"
};

const input = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  borderRadius: "10px",
  border: "none",
  fontSize: "16px"
};

const btn = {
  width: "100%",
  padding: "14px",
  borderRadius: "10px",
  border: "none",
  background: "linear-gradient(135deg, #2196F3, #1565C0)",
  color: "white",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer"
};