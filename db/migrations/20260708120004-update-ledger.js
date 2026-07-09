'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => queryInterface.sequelize.transaction(
    async (transaction) => {
      // Remove locationType column
      await queryInterface.removeColumn('ledgers', 'locationType', { transaction });

      // Add FK constraint to locationId if not already present
      try {
        await queryInterface.changeColumn('ledgers', 'locationId', {
          type: Sequelize.UUID,
          references: {
            model: 'locations',
            key: 'id'
          },
          onDelete: 'RESTRICT'
        }, { transaction });
      } catch (err) {
        // Column might already have constraints
        console.warn('Could not update locationId column:', err);
      }
    }
  ),

  async down(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(
      async (transaction) => {
        // Add back locationType column
        await queryInterface.addColumn('ledgers', 'locationType', {
          type: Sequelize.STRING
        }, { transaction });

        // Revert locationId to simple UUID (removing FK)
        try {
          await queryInterface.changeColumn('ledgers', 'locationId', {
            type: Sequelize.UUID
          }, { transaction });
        } catch (err) {
          console.warn('Could not revert locationId column:', err);
        }
      }
    );
  }
};
