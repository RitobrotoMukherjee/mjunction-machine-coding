const jwt = require("jsonwebtoken");

exports.generateToken = (owner) => {
  return jwt.sign(
    { id: owner.id, username: owner.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};
