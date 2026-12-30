'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      const [column] = await queryInterface.sequelize.query(
        `SELECT data_type
         FROM information_schema.columns
         WHERE table_schema = current_schema()
           AND table_name = 'users'
           AND column_name = 'profileId'`,
        { transaction, type: Sequelize.QueryTypes.SELECT }
      );

      if (!column || column.data_type === 'uuid') {
        return;
      }

      if (!['character varying', 'text'].includes(column.data_type)) {
        throw new Error(`Cannot convert users.profileId from ${column.data_type} to UUID`);
      }

      const [invalidRows] = await queryInterface.sequelize.query(
        `SELECT COUNT(*)::int AS count
         FROM "users"
         WHERE "profileId" IS NOT NULL
           AND "profileId" !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'`,
        { transaction, type: Sequelize.QueryTypes.SELECT }
      );

      if (invalidRows.count > 0) {
        throw new Error(
          `Cannot convert users.profileId to UUID: ${invalidRows.count} non-UUID value(s) exist. Inspect and correct this data, then rerun the migration.`
        );
      }

      await queryInterface.sequelize.query(
        `ALTER TABLE "users"
         ALTER COLUMN "profileId" TYPE UUID USING "profileId"::uuid`,
        { transaction }
      );
    });
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      const [column] = await queryInterface.sequelize.query(
        `SELECT data_type
         FROM information_schema.columns
         WHERE table_schema = current_schema()
           AND table_name = 'users'
           AND column_name = 'profileId'`,
        { transaction, type: Sequelize.QueryTypes.SELECT }
      );

      if (column?.data_type === 'uuid') {
        await queryInterface.sequelize.query(
          `ALTER TABLE "users"
           ALTER COLUMN "profileId" TYPE VARCHAR USING "profileId"::text`,
          { transaction }
        );
      }
    });
  },
};
