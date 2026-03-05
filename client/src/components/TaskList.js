import { useEffect, useState } from "react";
import {
  getTasks,
  softDeleteTask,
  hardDeleteTask,
  updateTask
} from "../services/taskService";

function TaskList() {

  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const loadTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const softDelete = async (id) => {
    await softDeleteTask(id);
    window.location.reload();
  };

  const hardDelete = async (id) => {
    await hardDeleteTask(id);
    window.location.reload();
  };

  const startEdit = (task) => {
    setEditingId(task._id);
    setEditData(task);
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  const saveEdit = async (id) => {
    await updateTask(id, editData);
    setEditingId(null);
    window.location.reload();
  };

  return (
    <div className="tasks-container">

      {tasks.map((task) => (
        <div className="task-card" key={task._id}>
            <p><strong>Course:</strong> {task.course}</p>
            <p><strong>Task:</strong> {task.title}</p>
            <p><strong>Type:</strong> {task.type}</p>
            <p><strong>Priority:</strong> {task.priority}</p>

            <button onClick={() => startEdit(task)}>Edit</button>
            <button onClick={() => softDelete(task._id)}>Archive</button>
            <button onClick={() => hardDelete(task._id)}>Delete</button>
        </div>
        ))}

    </div>
  );
}

export default TaskList;