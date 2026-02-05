const jwt = require("jsonwebtoken");
const tokenBlacklist = require('../helpers/tokenBlacklist');

module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  if (tokenBlacklist.has(token)) {
    return res.status(401).json({ message: "Token revoked" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.owner = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};