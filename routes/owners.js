const express = require('express');
const router = express.Router();
const { Owner } = require('../models');
const bcrypt = require('bcrypt');
const { generateToken } = require('../helpers/jwt');
const auth = require('../middleware/auth');
const tokenBlacklist = require('../helpers/tokenBlacklist');

router.post("/register", async (req, res) => {
  const { name, username, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  await Owner.create({
    ownerName: name,
    userName: username,
    password: hash
  });

  res.json({ message: "Owner registered" });
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const owner = await Owner.findOne({ where: { userName: username } });
  if (!owner) return res.status(401).json({ message: "Invalid credentials" });

  const isValid = await bcrypt.compare(password, owner.password);
  if (!isValid) return res.status(401).json({ message: "Invalid credentials" });

  const token = generateToken(owner);
  res.json({ token });
})

router.post('/logout', auth, (req, res) => {
  const header = req.headers.authorization || '';
  const token = header.split(' ')[1];
  if (token) {
    tokenBlacklist.add(token);
  }
  return res.json({ message: 'Logged out' });
});

router._tokenBlacklist = tokenBlacklist;

module.exports = router;
