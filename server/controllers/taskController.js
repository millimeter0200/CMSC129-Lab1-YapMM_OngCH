const Task = require("../models/Task");
const BackupTask = require("../models/BackupTask");

// CREATE
exports.createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    await BackupTask.create(req.body);
    res.json(task);
  } catch (err) {
    res.status(500).json(err);
  }
};

// READ ALL TASKS
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ isDeleted: false });
    res.json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
};

// UPDATE TASK
exports.updateTask = async (req, res) => {
  try {
    const updated = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json(err);
  }
};

//SOFT DELETE
exports.softDelete = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true }
    );

    res.json(task);
  } catch (err) {
    res.status(500).json(err);
  }
};

//HARD DELETE
exports.hardDelete = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task permanently deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
};

// GET ARCHIVED TASKS
exports.getArchivedTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ isDeleted: true });
    res.json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
};

// RESTORE TASK
exports.restoreTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { isDeleted: false },
      { new: true }
    );

    res.json(task);
  } catch (err) {
    res.status(500).json(err);
  }
};