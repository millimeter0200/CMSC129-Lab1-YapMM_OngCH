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
     setTask({
      course: "",
      taskTitle: "",
      type: "",
      priority: ""
    });
    refresh();
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
    <h2 className="section-title">Add New Task</h2>

      <input
        name="course"
        placeholder="Course"
        value={task.course}
        onChange={handleChange}
        required
      />

      <input
        name="taskTitle"
        placeholder="Task Title"
        value={task.taskTitle}
        onChange={handleChange}
        required
      />

      <input
        name="type"
        placeholder="Type"
        value={task.type}
        onChange={handleChange}
        required
      />

      <input
        name="priority"
        placeholder="Priority"
         value={task.priority}
        onChange={handleChange}
        required
      />

      <button className="btn">Add Task</button>

    </form>
  );
}

export default TaskForm;