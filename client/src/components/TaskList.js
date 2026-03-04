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
    <div>

      <h2>Tasks</h2>

      {tasks.map(task => (

        <div key={task._id} style={{border:"1px solid gray", padding:"10px", margin:"10px"}}>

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

              <button onClick={() => saveEdit(task._id)}>
                Save
              </button>

            </>

          ) : (

            <>
              <p><b>Course:</b> {task.course}</p>
              <p><b>Task:</b> {task.taskTitle}</p>
              <p><b>Type:</b> {task.type}</p>
              <p><b>Priority:</b> {task.priority}</p>

              <button onClick={() => startEdit(task)}>
                Edit
              </button>

              <button onClick={() => softDelete(task._id)}>
                Archive
              </button>

              <button onClick={() => hardDelete(task._id)}>
                Delete
              </button>
            </>

          )}

        </div>

      ))}

    </div>
  );
}

export default TaskList;