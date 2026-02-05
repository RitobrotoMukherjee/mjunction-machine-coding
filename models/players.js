'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Player extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
        Player.belongsToMany(models.Team, {
          through: models.TeamPlayer,
          foreignKey: 'player_id',
          otherKey: 'team_id',
          as: 'teams'
        });
    }
  }
  Player.init({
    player_name: DataTypes.STRING,
    designation: DataTypes.ENUM('Batsman', 'Bowler', 'All-Rounder', 'Wicket-Keeper')
  }, {
    sequelize,
    modelName: 'Player',
  });
  return Player;
};