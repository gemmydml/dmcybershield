import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setMessage(data.message || "Login failed");
        setLoading(false);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      const destination = data.user?.role === "admin" ? "/admin" : "/dashboard";
      navigate(destination, { replace: true });

    } catch (err) {
      console.error(err);
      setMessage("Backend server is not running.");
    }

    setLoading(false);
  }

  return (
    <div
      style={{
        background: "#050816",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 30,
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: 430,
          background: "#0b1220",
          padding: 35,
          borderRadius: 15,
          color: "#fff",
        }}
      >
        <h1
          style={{
            color: "#00ffff",
            textAlign: "center",
          }}
        >
          DMCyberShield
        </h1>

        <p
          style={{
            color: "#94a3b8",
            textAlign: "center",
            marginBottom: 30,
          }}
        >
          Secure Client Portal
        </p>

        <input
          style={input}
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          style={input}
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <button style={button} disabled={loading}>
          {loading ? "Signing In..." : "Login"}
        </button>

        {message && (
          <p
            style={{
              color: "tomato",
              marginTop: 20,
              textAlign: "center",
            }}
          >
            {message}
          </p>
        )}

        <p
          style={{
            textAlign: "center",
            marginTop: 25,
          }}
        >
          Don't have an account?{" "}
          <Link
            to="/signup"
            style={{
              color: "#00ffff",
            }}
          >
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
}

const input = {
  width: "100%",
  padding: 15,
  marginBottom: 20,
  borderRadius: 8,
  border: "1px solid #1f2937",
  background: "#111827",
  color: "#fff",
  boxSizing: "border-box",
};

const button = {
  width: "100%",
  padding: 15,
  background: "#00ffff",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: "bold",
};