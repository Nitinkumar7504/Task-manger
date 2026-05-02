import { useNavigate } from "react-router-dom";
import Projects from "./Projects";
import "../styles/admin.css";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="admin-container">
      <h1>Admin Dashboard </h1>
      <p>Welcome Admin!</p>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>

      {/* ✅ ONLY THIS */}
      <div className="admin-section">
        <Projects />
      </div>

    </div>
  );
}