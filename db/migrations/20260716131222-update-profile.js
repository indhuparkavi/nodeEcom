'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => queryInterface.sequelize.transaction(
    async (transaction) => {
      const tableInfo = await queryInterface.describeTable('profiles').catch(() => null);
      if (!tableInfo) {
        return;
      }
      if (tableInfo.userId) {
        await queryInterface.removeColumn('profiles', 'userId', { transaction });
      }
    }
  ),

  async down(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(
      async (transaction) => {
        await queryInterface.addColumn('profile', 'userId', { transaction });
      }
    );
  }
};
