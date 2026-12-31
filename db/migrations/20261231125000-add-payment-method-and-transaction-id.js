'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      const columns = await queryInterface.describeTable('payments', { transaction });
      if (!columns.paymentMethod) {
        await queryInterface.addColumn('payments', 'paymentMethod', {
          type: Sequelize.STRING,
          allowNull: true,
        }, { transaction });
      }
      if (!columns.transactionId) {
        await queryInterface.addColumn('payments', 'transactionId', {
          type: Sequelize.STRING,
          allowNull: true,
        }, { transaction });
      }
    });
  },

  async down(queryInterface) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      const columns = await queryInterface.describeTable('payments', { transaction });
      if (columns.transactionId) {
        await queryInterface.removeColumn('payments', 'transactionId', { transaction });
      }
      if (columns.paymentMethod) {
        await queryInterface.removeColumn('payments', 'paymentMethod', { transaction });
      }
    });
  },
};
