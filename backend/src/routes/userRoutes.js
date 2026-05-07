const express =
  require("express");

const router =
  express.Router();

const protect =
  require("../middleware/authMiddleware");

const authorize =
  require("../middleware/roleMiddleware");

const {
  getUsers
} = require(
  "../controllers/userController"
);


// ADMIN ONLY
router.get(
  "/",
  protect,
  authorize("ADMIN"),
  getUsers
);

module.exports = router;