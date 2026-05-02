import { useEffect, useState } from "react";
import API from "../services/api";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await API.get("/tasks/my");
    setTasks(res.data);
  };

  const markComplete = async (id) => {
    await API.put(`/tasks/${id}`, { status: "completed" });
    fetchTasks();
  };

  return (
    <div>
      <h3>My Tasks</h3>

      {tasks.map(t => (
        <div key={t._id}>
          <p>{t.title} - {t.status}</p>

          {t.status !== "completed" && (
            <button onClick={() => markComplete(t._id)}>
              Mark Completed
            </button>
          )}
        </div>
      ))}
    </div>
  );
}