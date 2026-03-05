import { useEffect, useState } from "react";
import axios from "axios";
import { restoreTask } from "../services/taskService";

function ArchiveList() {

  const [tasks, setTasks] = useState([]);

  const loadArchivedTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks/archived");
    setTasks(res.data);
  };

  useEffect(() => {
    loadArchivedTasks();
  }, []);

  const restore = async (id) => {
    await restoreTask(id);
    window.location.reload();
  };

  return (
    <div>


      {tasks.length === 0 && <p>No archived tasks</p>}

      {tasks.map(task => (
        <div
          className="task-card"
          key={task._id}
        //   style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}
        >
          <p><b>Course:</b> {task.course}</p>
          <p><b>Task:</b> {task.taskTitle}</p>

          <button onClick={() => restore(task._id)}>
            Restore
          </button>

        </div>
      ))}

    </div>
  );
}

export default ArchiveList;