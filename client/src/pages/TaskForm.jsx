import { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/task.css";

export default function TaskForm() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    assignedTo: "",
    project: "",
    dueDate: ""
  });

  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchProjects();
    fetchUsers();
  }, []);

  const fetchProjects = async () => {
    const res = await API.get("/projects/my");
    setProjects(res.data);
  };

  // 🔥 NOTE: you must create this API if not exists
  const fetchUsers = async () => {
    const res = await API.get("/users"); // admin only
    setUsers(res.data);
  };

  const handleSubmit = async () => {
    if (!form.title || !form.assignedTo || !form.project || !form.dueDate) {
      return alert("All fields required ❌");
    }

    await API.post("/tasks/create", form);

    alert("Task Created ✅");

    setForm({
      title: "",
      description: "",
      assignedTo: "",
      project: "",
      dueDate: ""
    });
  };

  return (
    <div className="task-container">
      <h2>Create Task</h2>

      <input
        className="task-input"
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <textarea
        className="task-input"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      {/* PROJECT DROPDOWN */}
      <select
        className="task-input"
        value={form.project}
        onChange={(e) => setForm({ ...form, project: e.target.value })}
      >
        <option value="">Select Project</option>
        {projects.map((p) => (
          <option key={p._id} value={p._id}>
            {p.name}
          </option>
        ))}
      </select>

      {/* USER DROPDOWN */}
      <select
        className="task-input"
        value={form.assignedTo}
        onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
      >
        <option value="">Assign User</option>
        {users.map((u) => (
          <option key={u._id} value={u._id}>
            {u.name}
          </option>
        ))}
      </select>

      <input
        className="task-input"
        type="date"
        value={form.dueDate}
        onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
      />

      <button className="task-btn" onClick={handleSubmit}>
        Create Task
      </button>
    </div>
  );
}