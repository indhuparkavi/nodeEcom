'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        ALTER TABLE "variants"
          ALTER COLUMN "stockId" TYPE UUID USING "stockId"::uuid,
          ALTER COLUMN "colorId" TYPE UUID USING NULLIF("colorId", '')::uuid,
          ALTER COLUMN "sizeId" TYPE UUID USING NULLIF("sizeId", '')::uuid;
      `, { transaction });
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        ALTER TABLE "variants"
          ALTER COLUMN "stockId" TYPE VARCHAR(255) USING "stockId"::text,
          ALTER COLUMN "colorId" TYPE VARCHAR(255) USING "colorId"::text,
          ALTER COLUMN "sizeId" TYPE VARCHAR(255) USING "sizeId"::text;
      `, { transaction });
    });
  },
};
