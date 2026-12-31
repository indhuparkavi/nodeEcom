'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      let columns = await queryInterface.describeTable('invoices', { transaction });

      if (columns.userId && !columns.createdBy) {
        await queryInterface.renameColumn('invoices', 'userId', 'createdBy', { transaction });
        columns = await queryInterface.describeTable('invoices', { transaction });
      } else if (!columns.createdBy) {
        await queryInterface.addColumn('invoices', 'createdBy', {
          type: Sequelize.UUID,
          allowNull: true,
        }, { transaction });
        columns = await queryInterface.describeTable('invoices', { transaction });
      }

      const missingColumns = {
        productId: { type: Sequelize.UUID, allowNull: true },
        ledgerId: { type: Sequelize.UUID, allowNull: true },
        expireDate: { type: Sequelize.DATE, allowNull: true },
        locationId: { type: Sequelize.UUID, allowNull: true },
        quantity: { type: Sequelize.FLOAT, allowNull: true },
      };

      for (const [columnName, definition] of Object.entries(missingColumns)) {
        if (!columns[columnName]) {
          await queryInterface.addColumn('invoices', columnName, definition, { transaction });
        }
      }

      columns = await queryInterface.describeTable('invoices', { transaction });
      if (columns.userId && columns.createdBy) {
        await queryInterface.sequelize.query(
          'UPDATE "invoices" SET "createdBy" = "userId" WHERE "createdBy" IS NULL AND "userId" IS NOT NULL',
          { transaction }
        );
      }
      await queryInterface.sequelize.query(`
        UPDATE "invoices" AS invoice
        SET "productId" = COALESCE(invoice."productId", orders."productId"),
            "quantity" = COALESCE(invoice."quantity", orders."quantity"::double precision),
            "createdBy" = COALESCE(invoice."createdBy", orders."createdBy", orders."orderedBy")
        FROM "orders" AS orders
        WHERE invoice."orderId" = orders."id"
          AND (
            invoice."productId" IS NULL
            OR invoice."quantity" IS NULL
            OR invoice."createdBy" IS NULL
          )
      `, { transaction });

      const [unresolvedRows] = await queryInterface.sequelize.query(`
        SELECT COUNT(*)::integer AS count
        FROM "invoices"
        WHERE "productId" IS NULL OR "quantity" IS NULL OR "createdBy" IS NULL
      `, { transaction });
      if (unresolvedRows[0].count > 0) {
        throw new Error(
          `Cannot enforce required invoice fields: ${unresolvedRows[0].count} row(s) lack productId, quantity, or createdBy`
        );
      }

      await queryInterface.changeColumn('invoices', 'productId', {
        type: Sequelize.UUID,
        allowNull: false,
      }, { transaction });
      await queryInterface.changeColumn('invoices', 'quantity', {
        type: Sequelize.FLOAT,
        allowNull: false,
      }, { transaction });
      await queryInterface.changeColumn('invoices', 'createdBy', {
        type: Sequelize.UUID,
        allowNull: false,
      }, { transaction });
    });
  },

  async down() {
    // Keep the new columns and renamed data to avoid deleting invoice history.
  },
};
