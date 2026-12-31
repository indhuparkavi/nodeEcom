'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      const columns = await queryInterface.describeTable('payments', { transaction });
      if (columns.bankId) {
        await queryInterface.sequelize.query(
          'ALTER TABLE "payments" ALTER COLUMN "bankId" DROP NOT NULL',
          { transaction }
        );
      }
    });
  },

  async down(queryInterface) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      const columns = await queryInterface.describeTable('payments', { transaction });
      if (!columns.bankId) {
        return;
      }

      const [rows] = await queryInterface.sequelize.query(
        'SELECT 1 FROM "payments" WHERE "bankId" IS NULL LIMIT 1',
        { transaction }
      );
      if (rows.length > 0) {
        throw new Error('Cannot make payments.bankId required while null values exist');
      }

      await queryInterface.sequelize.query(
        'ALTER TABLE "payments" ALTER COLUMN "bankId" SET NOT NULL',
        { transaction }
      );
    });
  },
};
