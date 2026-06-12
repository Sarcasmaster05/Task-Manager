import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      navigate("/dashboard");

    } catch (err) {

      alert(err.response?.data?.message || "Login Failed");

    }

  };

  return (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh"
    }}
  >
    <div
      style={{
        background: "white",
        padding: "40px",
        borderRadius: "20px",
        width: "420px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
      }}
    >

      <>
  <h1 style={{ marginBottom: "10px" }}>
    Task Manager
  </h1>

  <p style={{ color: "#666" }}>
    Backend Developer Assignment
  </p>

  <h2>Login</h2>
</>

      <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Login
      </button>

      <br /><br />

      <Link to="/register">
        Create Account
      </Link>

    </div>
  </div>
);
}

export default Login;