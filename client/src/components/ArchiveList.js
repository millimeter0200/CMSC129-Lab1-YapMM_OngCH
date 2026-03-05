import { useEffect, useState } from "react";
import axios from "axios";
import { restoreTask } from "../services/taskService";

function ArchiveList({ refreshKey, refresh }) {

  const [tasks, setTasks] = useState([]);

  const loadArchivedTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks/archived");
    setTasks(res.data);
  };

  useEffect(() => {
    loadArchivedTasks();
  }, [refreshKey]);

  const restore = async (id) => {
    await restoreTask(id);
    window.location.reload();
    refresh()
  };

  return (
    <div className="section">

      <h2 className="section-title">Archived Tasks</h2>

      {tasks.length === 0 && <p className="empty-text">No archived tasks</p>}

      {tasks.map(task => (
        <div
          key={task._id}  className="card">
          <p><strong>Course:</strong> {task.course}</p>
          <p><strong>Task:</strong> {task.taskTitle}</p>

          <button className="btn" onClick={() => restore(task._id)}>
            Restore
          </button>

        </div>
      ))}

    </div>
  );
}

export default ArchiveList;