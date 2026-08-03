'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => queryInterface.sequelize.transaction(
    async (transaction) => {
      const tableInfo = await queryInterface.describeTable('stocks').catch(() => null);
      if (!tableInfo) {
        return;
      }
      if (!tableInfo.locationId) {
        await queryInterface.addColumn('stocks', 'locationId', {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'locations',
            key: 'id'
          },
          onDelete: 'RESTRICT'
        }, { transaction });
      }
    }
  ),

  async down(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(
      async (transaction) => {
        await queryInterface.removeColumn('stocks', 'locationId', { transaction });
      }
    );
  }
};
