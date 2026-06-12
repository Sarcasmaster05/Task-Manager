import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Register() {

  const [form, setForm] = useState({
    name: "",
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
        "http://localhost:5000/api/auth/register",
        form
      );

      alert(res.data.message);

    } catch (err) {

      alert(err.response?.data?.message || "Error");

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
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        animation: "fadeIn 0.8s ease"
      }}
    >

      <h1 style={{ textAlign: "center" }}>
        Register
      </h1>

      <input
        name="name"
        placeholder="Name"
        onChange={handleChange}
      />

      <br /><br />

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

      <button
        style={{
          width: "100%"
        }}
        onClick={handleSubmit}
      >
        Register
      </button>

      <br /><br />

      <div
        style={{
          textAlign: "center"
        }}
      >
        <Link to="/">
          Already have an account? Login
        </Link>
      </div>

    </div>
  </div>
);
}

export default Register;