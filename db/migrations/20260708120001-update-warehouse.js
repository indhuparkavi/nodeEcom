'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => queryInterface.sequelize.transaction(
    async (transaction) => {
      // Remove location column
      await queryInterface.removeColumn('warehouses', 'location', { transaction });

      // Add locationId column
      await queryInterface.addColumn('warehouses', 'locationId', {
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
        await queryInterface.removeColumn('warehouses', 'locationId', { transaction });

        // Add back location column
        await queryInterface.addColumn('warehouses', 'location', {
          type: Sequelize.STRING,
          allowNull: false
        }, { transaction });
      }
    );
  }
};
