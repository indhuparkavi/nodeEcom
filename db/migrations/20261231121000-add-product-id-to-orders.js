'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const columns = await queryInterface.describeTable('orders');
    if (!columns.productId) {
      await queryInterface.addColumn('orders', 'productId', {
        type: Sequelize.UUID,
        allowNull: true,
      });
    }
  },

  async down(queryInterface) {
    const columns = await queryInterface.describeTable('orders');
    if (columns.productId) {
      await queryInterface.removeColumn('orders', 'productId');
    }
  },
};
