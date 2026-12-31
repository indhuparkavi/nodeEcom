'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      const columns = await queryInterface.describeTable('orders', { transaction });
      if (!columns.paymentMethod) {
        await queryInterface.addColumn('orders', 'paymentMethod', {
          type: Sequelize.STRING,
          allowNull: true,
        }, { transaction });
      }
      if (!columns.transactionId) {
        await queryInterface.addColumn('orders', 'transactionId', {
          type: Sequelize.STRING,
          allowNull: true,
        }, { transaction });
      }
    });
  },

  async down(queryInterface) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      const columns = await queryInterface.describeTable('orders', { transaction });
      if (columns.transactionId) {
        await queryInterface.removeColumn('orders', 'transactionId', { transaction });
      }
      if (columns.paymentMethod) {
        await queryInterface.removeColumn('orders', 'paymentMethod', { transaction });
      }
    });
  },
};
