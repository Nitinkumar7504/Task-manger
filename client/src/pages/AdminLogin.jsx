import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/login.css"; // ✅ reuse same CSS

export default function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");

    // validation
    if (!form.email || !form.password) {
      setError("All fields required ❌");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/login", form);

      if (res.data.role !== "admin") {
        setError("Not an admin ❌");
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      navigate("/admin-dashboard");

    } catch (err) {
      setError(err.response?.data?.msg || "Login failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <h2 className="login-title">Admin Login</h2>

        {error && <p className="error-text">{error}</p>}

        <input
          className="login-input"
          placeholder="Email"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          className="login-input"
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          className="login-btn"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login as Admin"}
        </button>

        <button
          className="login-btn admin-btn"
          onClick={() => navigate("/")}
        >
          ⬅ Back to Login
        </button>

      </div>
    </div>
  );
}