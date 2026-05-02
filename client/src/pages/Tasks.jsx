import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    projectId: "",
    dueDate: ""
  });

  // =========================
  // FETCH TASKS
  // =========================
  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks/my"); // ✅ correct route
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // FETCH PROJECTS
  // =========================
  const fetchProjects = async () => {
    try {
      const res = await API.get("/projects/my");
      setProjects(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchProjects();
  }, []);

  // =========================
  // CREATE TASK
  // =========================
  const createTask = async () => {
    try {
      if (!form.title || !form.projectId) {
        return alert("Title & Project required ❌");
      }

      await API.post("/tasks/create", {
        title: form.title,
        description: form.description,
        projectId: form.projectId,   // ✅ FIXED
        dueDate: form.dueDate
      });

      alert("Task Created ✅");

      setForm({
        title: "",
        description: "",
        projectId: "",
        dueDate: ""
      });

      fetchTasks();

    } catch (err) {
      console.log(err);
      alert("Error creating task ❌");
    }
  };

  return (
    <div>
      <Navbar />

      <h2>Tasks</h2>

      {/* ================= FORM ================= */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        {/* ✅ PROJECT DROPDOWN */}
        <select
          value={form.projectId}
          onChange={(e) =>
            setForm({ ...form, projectId: e.target.value })
          }
        >
          <option value="">Select Project</option>

          {projects.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={form.dueDate}
          onChange={(e) =>
            setForm({ ...form, dueDate: e.target.value })
          }
        />

        <button onClick={createTask}>Create Task</button>
      </div>

      {/* ================= TASK LIST ================= */}
      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        tasks.map((t) => (
          <TaskCard key={t._id} task={t} refresh={fetchTasks} />
        ))
      )}
    </div>
  );
}