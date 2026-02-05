'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Players', [{
      player_name: "Ritobroto 1",
      designation: "Batsman",
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      player_name: "Ritobroto 2",
      designation: "Wicket-Keeper",
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      player_name: "Ritobroto 3",
      designation: "Bowler",
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      player_name: "Ritobroto 4",
      designation: "All-Rounder",
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Players', null, {});
  }
};
