'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => queryInterface.sequelize.transaction(
    async (transaction) => {
      // Remove address column
      await queryInterface.removeColumn('shops', 'address', { transaction });

      // Add locationId column
      await queryInterface.addColumn('shops', 'locationId', {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'locations',
          key: 'id'
        },
        onDelete: 'RESTRICT'
      }, { transaction });
    }
  ),

  async down(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(
      async (transaction) => {
        // Remove locationId column
        await queryInterface.removeColumn('shops', 'locationId', { transaction });

        // Add back address column
        await queryInterface.addColumn('shops', 'address', {
          type: Sequelize.STRING,
          allowNull: false
        }, { transaction });
      }
    );
  }
};
