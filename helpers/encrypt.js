const crypto = require("crypto");

const algorithm = "aes-256-cbc";

if (!process.env.TEAM_SECRET) {
  throw new Error('Missing TEAM_SECRET environment variable');
}

const key = crypto.scryptSync(process.env.TEAM_SECRET, "salt", 32);

exports.encryptTeamCode = (text) => {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");
  return iv.toString('hex') + ':' + encrypted;
};
