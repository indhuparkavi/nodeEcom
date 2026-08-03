'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => queryInterface.sequelize.transaction(
    async (transaction) => {
      const tableName = 'warehouses';
      const tableInfo = await queryInterface.describeTable(tableName).catch(() => null);

      if (!tableInfo) {
        await queryInterface.createTable(tableName, {
          id: {
            type: Sequelize.UUID,
            allowNull: false,
            primaryKey: true,
            defaultValue: Sequelize.UUIDV4,
          },
          name: {
            type: Sequelize.STRING,
            allowNull: false,
          },
          supervisorId: {
            type: Sequelize.UUID,
          },
          locationId: {
            type: Sequelize.UUID,
            allowNull: false,
          },
          status: {
            type: Sequelize.STRING,
            allowNull: false,
          },
          storageCapacity: {
            type: Sequelize.FLOAT,
            allowNull: false,
          },
          storageAvailable: {
            type: Sequelize.FLOAT,
            allowNull: false,
          },
          storageOccupied: {
            type: Sequelize.FLOAT,
            allowNull: false,
          },
          contactNo: {
            type: Sequelize.STRING,
          },
          createdAt: {
            type: Sequelize.DATE,
            allowNull: false,
            defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
          },
          updatedAt: {
            type: Sequelize.DATE,
            allowNull: false,
            defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
          },
        }, { transaction });
        return;
      }

      if (tableInfo.location) {
        await queryInterface.removeColumn(tableName, 'location', { transaction });
      }

      if (!tableInfo.locationId) {
        await queryInterface.addColumn(tableName, 'locationId', {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'locations',
            key: 'id'
          },
          onDelete: 'RESTRICT'
        }, { transaction });
      }
    }
  ),

  async down(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(
      async (transaction) => {
        // Remove locationId column
        await queryInterface.removeColumn('warehouses', 'locationId', { transaction });

        // Add back location column
        await queryInterface.addColumn('warehouses', 'location', {
          type: Sequelize.STRING,
          allowNull: false
        }, { transaction });
      }
    );
  }
};
