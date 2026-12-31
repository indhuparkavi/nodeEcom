'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      const describe = await queryInterface.describeTable('orders', { transaction });

      if (describe.code && !describe.orderNo) {
        await queryInterface.renameColumn('orders', 'code', 'orderNo', { transaction });
      }
      if (describe.userId && !describe.createdBy) {
        await queryInterface.renameColumn('orders', 'userId', 'createdBy', { transaction });
      }
      if (describe.sellingPrice && !describe.price) {
        await queryInterface.renameColumn('orders', 'sellingPrice', 'price', { transaction });
      }

      const ensureColumn = async (name, definition) => {
        const columns = await queryInterface.describeTable('orders', { transaction });
        if (!columns[name]) {
          await queryInterface.addColumn('orders', name, definition, { transaction });
        }
      };

      await ensureColumn('orderType', { type: Sequelize.STRING, allowNull: false, defaultValue: 'Sales' });
      await ensureColumn('supplierName', { type: Sequelize.STRING, allowNull: true });
      await ensureColumn('fromLocationId', { type: Sequelize.UUID, allowNull: true });
      await ensureColumn('toLocationId', { type: Sequelize.UUID, allowNull: true });
      await ensureColumn('productId', { type: Sequelize.UUID, allowNull: true });
      await ensureColumn('orderedBy', { type: Sequelize.UUID, allowNull: true });
      await ensureColumn('status', { type: Sequelize.STRING, allowNull: false, defaultValue: 'Draft' });
    });
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      const describe = await queryInterface.describeTable('orders', { transaction });
      const removeColumn = async (name) => {
        const columns = await queryInterface.describeTable('orders', { transaction });
        if (columns[name]) await queryInterface.removeColumn('orders', name, { transaction });
      };

      await removeColumn('orderType');
      await removeColumn('supplierName');
      await removeColumn('fromLocationId');
      await removeColumn('toLocationId');
      await removeColumn('productId');
      await removeColumn('orderedBy');

      const current = await queryInterface.describeTable('orders', { transaction });
      if (current.orderNo && !current.code) {
        await queryInterface.renameColumn('orders', 'orderNo', 'code', { transaction });
      }
      if (current.createdBy && !current.userId) {
        await queryInterface.renameColumn('orders', 'createdBy', 'userId', { transaction });
      }
      if (current.price && !current.sellingPrice) {
        await queryInterface.renameColumn('orders', 'price', 'sellingPrice', { transaction });
      }
    });
  }
};