import { useEffect, useState } from "react";
import { getTasks, softDeleteTask, hardDeleteTask } from "../services/taskService";

function TaskList() {

  const [tasks, setTasks] = useState([]);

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
    loadTasks();
  };

  return (
    <div>

      <h2>Tasks</h2>

      {tasks.map(task => (
        <div key={task._id} style={{border:"1px solid gray", margin:"10px", padding:"10px"}}>

          <p><b>Course:</b> {task.course}</p>
          <p><b>Task:</b> {task.taskTitle}</p>
          <p><b>Type:</b> {task.type}</p>
          <p><b>Priority:</b> {task.priority}</p>
          <p><b>Status:</b> {task.status}</p>

          <button onClick={() => softDelete(task._id)}>
            Archive
          </button>

          <button onClick={() => hardDelete(task._id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default TaskList;