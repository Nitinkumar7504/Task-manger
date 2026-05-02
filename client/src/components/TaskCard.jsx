import API from "../services/api";

export default function TaskCard({ task, refresh }) {
  const updateStatus = async (status) => {
    await API.put(`/tasks/${task._id}`, { status });
    refresh();
  };

  return (
    <div>
      <h4>{task.title}</h4>
      <p>{task.status}</p>

      <button onClick={() => updateStatus("todo")}>Todo</button>
      <button onClick={() => updateStatus("in-progress")}>In Progress</button>
      <button onClick={() => updateStatus("done")}>Done</button>
    </div>
  );
}