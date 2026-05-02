import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div>
      <button onClick={() => navigate("/dashboard")}>Dashboard</button>
      <button onClick={() => navigate("/projects")}>Projects</button>
      <button onClick={() => navigate("/tasks")}>Tasks</button>
      <button onClick={logout}>Logout</button>
      <hr />
    </div>
  );
}