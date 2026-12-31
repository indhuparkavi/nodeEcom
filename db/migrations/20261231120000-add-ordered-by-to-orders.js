'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      const columns = await queryInterface.describeTable('orders', { transaction });
      if (!columns.orderedBy) {
        await queryInterface.addColumn('orders', 'orderedBy', {
          type: Sequelize.UUID,
          allowNull: true,
        }, { transaction });
      }

      await queryInterface.sequelize.query(
        'UPDATE "orders" SET "orderedBy" = "createdBy" WHERE "orderedBy" IS NULL AND "createdBy" IS NOT NULL',
        { transaction }
      );
    });
  },

  async down(queryInterface) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      const columns = await queryInterface.describeTable('orders', { transaction });
      if (columns.orderedBy) {
        await queryInterface.removeColumn('orders', 'orderedBy', { transaction });
      }
    });
  },
};
