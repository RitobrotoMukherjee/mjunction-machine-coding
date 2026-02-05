const router = require("express").Router();
const auth = require("../middleware/auth");
const { Team } = require("../models");
const { encryptTeamCode } = require("../helpers/encrypt");

router.post("/", auth, async (req, res) => {
  const { teamName, ownerId } = req.body;

  const encryptedCode = encryptTeamCode(teamName + Date.now());

  const team = await Team.create({
    team_name: teamName,
    team_code: encryptedCode,
    owner_id: ownerId
  });

  res.json({ message: "Team created", encryptedCode });
});

module.exports = router;
