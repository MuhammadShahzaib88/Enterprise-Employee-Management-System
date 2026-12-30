const express = require("express");
const {
  displayUser,
  editEmployee,
  getUserById,
  applyForLeave,
  leaveEmployee,
  approveLeave,
} = require("../controllers/userController");
const fileUpload = require("../middleware/file-upload");
const checkAuth = require("../middleware/check-auth");
const userRoutes = express.Router();
const { selfOrAdmin } = require("../middleware/guards");


userRoutes.use(checkAuth);

userRoutes.get("/", displayUser);
userRoutes.get("/:uid", getUserById);

userRoutes.patch(
  "/editEmployee/:uid",
  selfOrAdmin,
  fileUpload.single("image"),
  editEmployee
);

module.exports = userRoutes;
