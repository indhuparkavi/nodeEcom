'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      // Rename existing columns
      await queryInterface.renameColumn(
        'orders',
        'code',
        'orderNo',
        { transaction }
      );

      await queryInterface.renameColumn(
        'orders',
        'userId',
        'createdBy',
        { transaction }
      );

      await queryInterface.renameColumn(
        'orders',
        'sellingPrice',
        'price',
        { transaction }
      );

      await queryInterface.addColumn(
        'orders',
        'orderType',
        {
          type: Sequelize.STRING,
          allowNull: false,
        },
        { transaction }
      );

      await queryInterface.addColumn(
        'orders',
        'supplierName',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        { transaction }
      );

      await queryInterface.addColumn(
        'orders',
        'fromLocationId',
        {
          type: Sequelize.UUID,
          allowNull: true,
        },
        { transaction }
      );

      await queryInterface.addColumn(
        'orders',
        'toLocationId',
        {
          type: Sequelize.UUID,
          allowNull: true,
        },
        { transaction }
      );
    });
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      // Remove newly added columns
      await queryInterface.removeColumn(
        'orders',
        'orderType',
        { transaction }
      );

      await queryInterface.removeColumn(
        'orders',
        'supplierName',
        { transaction }
      );

      await queryInterface.removeColumn(
        'orders',
        'fromLocationId',
        { transaction }
      );

      await queryInterface.removeColumn(
        'orders',
        'toLocationId',
        { transaction }
      );

      // Rename columns back
      await queryInterface.renameColumn(
        'orders',
        'orderNo',
        'code',
        { transaction }
      );

      await queryInterface.renameColumn(
        'orders',
        'createdBy',
        'userId',
        { transaction }
      );

      await queryInterface.renameColumn(
        'orders',
        'price',
        'sellingPrice',
        { transaction }
      );
    });
  }
};