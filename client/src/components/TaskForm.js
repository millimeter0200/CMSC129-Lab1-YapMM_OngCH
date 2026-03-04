import { useState } from "react";
import { createTask } from "../services/taskService";

function TaskForm({ refresh }) {

  const [task, setTask] = useState({
    course: "",
    taskTitle: "",
    type: "",
    priority: ""
  });

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createTask(task);
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        name="course"
        placeholder="Course"
        onChange={handleChange}
      />

      <input
        name="taskTitle"
        placeholder="Task Title"
        onChange={handleChange}
      />

      <input
        name="type"
        placeholder="Type"
        onChange={handleChange}
      />

      <input
        name="priority"
        placeholder="Priority"
        onChange={handleChange}
      />

      <button>Add Task</button>

    </form>
  );
}

export default TaskForm;