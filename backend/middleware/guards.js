const User = require("../models/user");

const isAdmin = async (req) => {
  const me = await User.findById(req.userData.userId);
  return !!(me && me.isSuperUser);
};
const deny = (res) => res.status(403).send({ message: "Not allowed", success: false });

exports.adminOnly = async (req, res, next) =>
  (await isAdmin(req)) ? next() : deny(res);
exports.selfOrAdmin = async (req, res, next) =>
  req.params.uid === req.userData.userId || (await isAdmin(req)) ? next() : deny(res);
exports.isAdmin = isAdmin;
