import { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/login.css"; // ✅ CSS import

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔁 Auto redirect if already logged in
  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role === "admin") navigate("/admin-dashboard");
    else if (role === "member") navigate("/dashboard");
  }, [navigate]);

  // 🔐 Handle Login
  const handleLogin = async () => {
    setError("");

    if (!form.email || !form.password) {
      setError("All fields are required ❌");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/dashboard");
      }

    } catch (err) {
      setError(err.response?.data?.msg || "Invalid credentials ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <h2 className="login-title">Login</h2>

        {error && <p className="error-text">{error}</p>}

        <input
          className="login-input"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          className="login-input"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          className="login-btn"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Logging in..." : "User Login"}
        </button>

        <button
          className="login-btn admin-btn"
          onClick={() => navigate("/admin")}
        >
          Admin Login
        </button>

        <p className="signup-text">
          Don't have an account?
          <span
            className="signup-link"
            onClick={() => navigate("/signup")}
          >
            Signup
          </span>
        </p>

      </div>
    </div>
  );
}