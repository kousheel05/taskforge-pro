const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");

const authorize =
  require("../middleware/roleMiddleware");

const {

  createTask,
  getTasks,
  updateTask,
  deleteTask

} = require("../controllers/taskController");


// CREATE TASK
router.post(
  "/",
  protect,
  authorize("ADMIN"),
  createTask
);


// GET ALL TASKS
router.get(
  "/",
  protect,
  getTasks
);


// UPDATE TASK
router.put(
  "/:id",
  protect,
  updateTask
);


// DELETE TASK
router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  deleteTask
);

module.exports = router;