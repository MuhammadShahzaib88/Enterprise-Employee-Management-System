const express = require("express");
const {
  applyForLeave,
  approveLeave,
  leaveEmployee,
  pastLeaves,
} = require("../controllers/leaveContoller");
const leaveRoutes = express.Router();
const { adminOnly, selfOrAdmin } = require("../middleware/guards");
leaveRoutes.use(require("../middleware/check-auth"));

leaveRoutes.get("/applied-leave", adminOnly, leaveEmployee);

leaveRoutes.patch("/applyForleave/:uid", selfOrAdmin, applyForLeave);
leaveRoutes.patch("/approve-leave/:leaveId", adminOnly, approveLeave);

module.exports = leaveRoutes;
