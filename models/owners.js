'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Owner extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Owner.hasMany(models.Team, {
        foreignKey: "owner_id"
      })
    }
  }
  Owner.init({
    ownerName: {
      type: DataTypes.STRING,
      field: 'owner_name',
    },
    userName: {
      type: DataTypes.STRING,
      field: 'user_name'
    },
    password: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Owner',
  });
  return Owner;
};