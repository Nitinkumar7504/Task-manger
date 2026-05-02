import { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/projects.css";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);

  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const [task, setTask] = useState({
    title: "",
    description: "",
    projectId: "",
    assignedTo: "",
    dueDate: ""
  });

  // =====================
  // FETCH PROJECTS
  // =====================
  const fetchProjects = async () => {
    try {
      const res = await API.get("/projects/my");
      setProjects(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // =====================
  // FETCH USERS
  // =====================
  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProjects();
    fetchUsers();
  }, []);

  // =====================
  // CREATE PROJECT
  // =====================
  const createProject = async () => {
    try {
      if (!name) return alert("Enter project name");

      setLoading(true);

      await API.post("/projects/create", { name });

      alert("Project Created ✅");

      setName("");
      fetchProjects();

    } catch (err) {
      console.log(err);
      alert("Error creating project ❌");
    } finally {
      setLoading(false);
    }
  };

  // =====================
  // CREATE TASK (FIXED)
  // =====================
  const createTask = async () => {
    try {
      const { title, description, projectId, assignedTo, dueDate } = task;

      if (!title || !projectId || !assignedTo) {
        return alert("Title, Project & User required ❌");
      }

      await API.post("/tasks/create", {
        title,
        description,
        projectId,
        assignedTo,
        dueDate
      });

      alert("Task Created ✅");

      setTask({
        title: "",
        description: "",
        projectId: "",
        assignedTo: "",
        dueDate: ""
      });

    } catch (err) {
      console.log(err);
      alert("Error creating task ❌");
    }
  };

  return (
    <div className="project-container">

      {/* ================= PROJECT ================= */}
      <h2 className="project-title">Projects</h2>

      <div className="project-form">
        <input
          className="project-input"
          placeholder="Project Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          className="project-btn"
          onClick={createProject}
          disabled={loading}
        >
          {loading ? "Creating..." : "Create"}
        </button>
      </div>

      <div className="project-list">
        {projects.map((p) => (
          <div key={p._id} className="project-card">
            {p.name}
          </div>
        ))}
      </div>

      {/* ================= TASK ================= */}
      <h2 className="project-title" style={{ marginTop: "40px" }}>
        Create Task
      </h2>

      <div className="project-form">

        <input
          className="project-input"
          placeholder="Title"
          value={task.title}
          onChange={(e) =>
            setTask({ ...task, title: e.target.value })
          }
        />

        <textarea
          className="project-input"
          placeholder="Description"
          value={task.description}
          onChange={(e) =>
            setTask({ ...task, description: e.target.value })
          }
        />

        {/* PROJECT DROPDOWN */}
        <select
          className="project-input"
          value={task.projectId}
          onChange={(e) =>
            setTask({ ...task, projectId: e.target.value })
          }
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
          className="project-input"
          value={task.assignedTo}
          onChange={(e) =>
            setTask({ ...task, assignedTo: e.target.value })
          }
        >
          <option value="">Assign User</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          className="project-input"
          value={task.dueDate}
          onChange={(e) =>
            setTask({ ...task, dueDate: e.target.value })
          }
        />

        <button className="project-btn" onClick={createTask}>
          Create Task
        </button>
      </div>
    </div>
  );
}