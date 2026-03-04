require("dotenv").config();
const mongoose = require("mongoose");

const primaryConnection = mongoose.createConnection(process.env.MONGO_URI_PRIMARY);

const TaskSchema = new mongoose.Schema({
  course: String,
  taskTitle: String,
  type: String,
  priority: String,
  status: {
    type: String,
    default: "Pending"
  },
  isDeleted: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = primaryConnection.model("Task", TaskSchema, "tasks");