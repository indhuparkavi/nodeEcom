'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => queryInterface.sequelize.transaction(
    async (transaction) => {
      await queryInterface.addColumn('users', 'profileId', {
        type: Sequelize.STRING,
      }, { transaction });
    },
    async (transaction) => {
      await queryInterface.addColumn('users', 'addressId', {
        type: Sequelize.STRING,
      }, { transaction });
    }
  ),

  async down(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(
      async (transaction) => {
        await queryInterface.removeColumn('users', 'profileId', { transaction });
      },
      async (transaction) => {
        await queryInterface.removeColumn('users', 'addressId', { transaction });
      }
    );
  }
};
