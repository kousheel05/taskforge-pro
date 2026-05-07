const express = require("express");

const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");

const {
  createProject,
  getProjects
} = require("../controllers/projectController");

const router = express.Router();

router.post(
  "/",
  protect,
  authorize("ADMIN"),
  createProject
);

router.get(
  "/",
  protect,
  getProjects
);

module.exports = router;