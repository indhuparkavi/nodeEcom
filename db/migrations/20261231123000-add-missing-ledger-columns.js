'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      const columns = await queryInterface.describeTable('ledgers', { transaction });
      const missingColumns = {
        serialNumber: { type: Sequelize.STRING, allowNull: true },
        expiredDate: { type: Sequelize.DATE, allowNull: true },
        deliveredDate: { type: Sequelize.DATE, allowNull: true },
      };

      for (const [columnName, definition] of Object.entries(missingColumns)) {
        if (!columns[columnName]) {
          await queryInterface.addColumn('ledgers', columnName, definition, { transaction });
        }
      }
    });
  },

  async down() {
    // These fields may contain data once deployed; avoid destructive rollback.
  },
};
