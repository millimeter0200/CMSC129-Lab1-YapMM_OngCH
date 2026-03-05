import { useEffect, useState } from "react";
import {
  getTasks,
  softDeleteTask,
  hardDeleteTask,
  updateTask
} from "../services/taskService";

function TaskList({ refreshKey, refresh }) {

  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const loadTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, [refreshKey]);

  const softDelete = async (id) => {
    await softDeleteTask(id);
     refresh();
  };

  const hardDelete = async (id) => {
    await hardDeleteTask(id);
     refresh();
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
     refresh();
  };

  return (
    <div className="section">

      <h2 className="section-title"> Tasks</h2>

      {tasks.length === 0 && <p className="empty-text">No tasks available.</p>}

      {tasks.map(task => (

        <div key={task._id} className="card">

          {editingId === task._id ? (

            <>
              <input
                name="course"
                value={editData.course}
                onChange={handleChange}
              />

              <input
                name="taskTitle"
                value={editData.taskTitle}
                onChange={handleChange}
              />

              <input
                name="type"
                value={editData.type}
                onChange={handleChange}
              />

              <input
                name="priority"
                value={editData.priority}
                onChange={handleChange}
              />

              <button className="btn" onClick={() => saveEdit(task._id)}>
                Save
              </button>

            </>

          ) : (

            <>
              <p><strong>Course:</strong> {task.course}</p>
              <p><strong>Task:</strong> {task.taskTitle}</p>
              <p><strong>Type:</strong> {task.type}</p>
              <p><strong>Priority:</strong> {task.priority}</p>

              <div className="button-group">
              <button className="btn" onClick={() => startEdit(task)}>Edit</button>
              <button className="btn" onClick={() => softDelete(task._id)}>Archive</button>
              <button className="btn-outline" onClick={() => hardDelete(task._id)}>Delete</button>
              </div>

            </>

          )}

        </div>

      ))}

    </div>
  );
}

export default TaskList;