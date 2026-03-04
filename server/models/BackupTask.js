require("dotenv").config();
const mongoose = require("mongoose");

const backupConnection = mongoose.createConnection(process.env.MONGO_URI_BACKUP);

const BackupTaskSchema = new mongoose.Schema({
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

module.exports = backupConnection.model("Task", BackupTaskSchema, "tasks");