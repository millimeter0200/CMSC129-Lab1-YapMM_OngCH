const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  course: { type: String, required: true },
  taskTitle: { type: String, required: true },
  type: { type: String },
  dueDate: { type: Date },
  priority: { type: String },
  status: { type: String, default: "Pending" },
  isDeleted: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Task", TaskSchema);