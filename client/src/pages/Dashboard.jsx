import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    overdue: 0,
    progress: 0 // ✅ added
  });

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks/my");
      const tasks = res.data;

      const total = tasks.length;
      const completed = tasks.filter(t => t.status === "completed").length;
      const pending = tasks.filter(t => t.status === "pending").length;
      const overdue = tasks.filter(
        t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== "completed"
      ).length;

      // ✅ PROGRESS CALCULATION
      const progress = total > 0 ? (completed / total) * 100 : 0;

      setStats({ total, completed, pending, overdue, progress });

    } catch (err) {
      console.log(err);
      alert("Error loading tasks");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="container">
      <h1 className="title">Dashboard</h1>

      <div className="card-container">
        <div className="card">
          <h3>Total</h3>
          <p>{stats.total}</p>
        </div>

        <div className="card completed">
          <h3>Completed</h3>
          <p>{stats.completed}</p>
        </div>

        <div className="card pending">
          <h3>Pending</h3>
          <p>{stats.pending}</p>
        </div>

        <div className="card overdue">
          <h3>Overdue</h3>
          <p>{stats.overdue}</p>
        </div>
      </div>

      {/* ✅ PROGRESS DISPLAY */}
      <div className="progress-section">
        <h3>Progress: {stats.progress.toFixed(0)}%</h3>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${stats.progress}%` }}
          ></div>
        </div>
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}