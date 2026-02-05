'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Team extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
        Team.belongsTo(models.Owner, {
          foreignKey: 'owner_id'
        })

        Team.belongsToMany(models.Player, {
          through: models.TeamPlayer,
          foreignKey: 'team_id',
          otherKey: 'player_id',
          as: 'players'
        });
    }
  }
  Team.init({
    owner_id: DataTypes.BIGINT,
    team_name: DataTypes.STRING,
    team_code: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Team',
  });
  return Team;
};