'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => queryInterface.sequelize.transaction(
    async (transaction) => {
      const tableName = 'shops';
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
          contactNo: {
            type: Sequelize.STRING,
            allowNull: false,
          },
          status: {
            type: Sequelize.STRING,
            allowNull: false,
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

      if (tableInfo.address) {
        await queryInterface.removeColumn(tableName, 'address', { transaction });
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
        await queryInterface.removeColumn('shops', 'locationId', { transaction });

        // Add back address column
        await queryInterface.addColumn('shops', 'address', {
          type: Sequelize.STRING,
          allowNull: false
        }, { transaction });
      }
    );
  }
};
