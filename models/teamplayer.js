'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class TeamPlayer extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      TeamPlayer.belongsTo(models.Team, {
        foreignKey: 'team_id',
        as: 'team'
      });

      TeamPlayer.belongsTo(models.Player, {
        foreignKey: 'player_id',
        as: 'player'
      });
    }
  }
  TeamPlayer.init({
    team_id: DataTypes.BIGINT,
    player_id: DataTypes.BIGINT
  }, {
    sequelize,
    modelName: 'TeamPlayer',
  });
  return TeamPlayer;
};