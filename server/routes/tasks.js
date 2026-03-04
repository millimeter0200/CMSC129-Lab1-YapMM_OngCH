const express = require("express");
const router = express.Router();

const taskController = require("../controllers/taskController");

router.post("/", taskController.createTask);
router.get("/", taskController.getTasks);
router.get("/archived", taskController.getArchivedTasks);
router.put("/:id", taskController.updateTask);
router.patch("/soft-delete/:id", taskController.softDelete);
router.patch("/restore/:id", taskController.restoreTask);
router.delete("/:id", taskController.hardDelete);

module.exports = router;