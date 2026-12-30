'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => queryInterface.sequelize.transaction(
    async (transaction) => {
      const columns = await queryInterface.describeTable('locations', { transaction });

      if (!columns.name && columns.locationName) {
        await queryInterface.renameColumn('locations', 'locationName', 'name', { transaction });
      } else if (!columns.name) {
        await queryInterface.addColumn('locations', 'name', {
          type: Sequelize.STRING,
          allowNull: true,
        }, { transaction });
      }

      const updatedColumns = await queryInterface.describeTable('locations', { transaction });
      if (!updatedColumns.locationId) {
        await queryInterface.addColumn('locations', 'locationId', {
          type: Sequelize.UUID,
          allowNull: true,
        }, { transaction });
      }

      const [locationType] = await queryInterface.sequelize.query(
        `SELECT data_type
         FROM information_schema.columns
         WHERE table_schema = current_schema()
           AND table_name = 'locations'
           AND column_name = 'locationType'`,
        { transaction, type: Sequelize.QueryTypes.SELECT }
      );

      if (locationType?.data_type === 'USER-DEFINED') {
        await queryInterface.sequelize.query(
          `ALTER TABLE "locations"
           ALTER COLUMN "locationType" TYPE VARCHAR(255)
           USING "locationType"::text`,
          { transaction }
        );
      }
    }
  ),

  down: (queryInterface) => queryInterface.sequelize.transaction(
    async (transaction) => {
      const columns = await queryInterface.describeTable('locations', { transaction });

      if (columns.locationId) {
        await queryInterface.removeColumn('locations', 'locationId', { transaction });
      }

      if (columns.name && !columns.locationName) {
        await queryInterface.renameColumn('locations', 'name', 'locationName', { transaction });
      }
    }
  ),
};
