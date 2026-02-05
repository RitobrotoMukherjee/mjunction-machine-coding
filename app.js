require('dotenv').config();
const express = require("express");
const app = express();
const playerRoutes = require('./routes/players.js');
const ownerRoutes = require('./routes/owners.js');
const teamsRoutes = require('./routes/team.js');

app.use(express.json());

app.use('/owners', ownerRoutes);
app.use('/players', playerRoutes);
app.use('/teams', teamsRoutes);

app.use((req, res) => {
    res.status(404).send(`404 ${req.url} not found`)
})

app.listen(8081, () => console.log(`Server started at 8081`))
