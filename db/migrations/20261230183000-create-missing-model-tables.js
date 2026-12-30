'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      const ensureTable = async (tableName, definition) => {
        const tables = await queryInterface.showAllTables({ transaction });
        if (!tables.includes(tableName)) {
          await queryInterface.createTable(tableName, definition, { transaction });
        }
      };

      await ensureTable('units', {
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
        storageType: {
          type: Sequelize.ARRAY(Sequelize.STRING),
          allowNull: false,
        },
        storageCapacity: {
          type: Sequelize.FLOAT,
          allowNull: false,
        },
        storageAvailable: {
          type: Sequelize.FLOAT,
        },
        warehouseId: {
          type: Sequelize.UUID,
          references: {
            model: 'warehouses',
            key: 'id',
          },
        },
        status: {
          type: Sequelize.STRING,
        },
        createdAt: {
          type: Sequelize.DATE,
        },
        updatedAt: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        },
      });

      await ensureTable('unitLocationModel', {
        id: {
          type: Sequelize.UUID,
          allowNull: false,
          primaryKey: true,
          defaultValue: Sequelize.UUIDV4,
        },
        status: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        unitId: {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'units',
            key: 'id',
          },
        },
        createdAt: {
          type: Sequelize.DATE,
        },
        updatedAt: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        },
      });

      await ensureTable('wastes', {
        id: {
          type: Sequelize.UUID,
          allowNull: false,
          primaryKey: true,
          defaultValue: Sequelize.UUIDV4,
        },
        wasteType: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        supervisorId: {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'users',
            key: 'id',
          },
        },
        quantity: {
          type: Sequelize.INTEGER,
          allowNull: false,
        },
        cost: {
          type: Sequelize.FLOAT,
          allowNull: false,
        },
        productId: {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'products',
            key: 'id',
          },
        },
        ledgerId: {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'ledgers',
            key: 'id',
          },
        },
        locationId: {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'locations',
            key: 'id',
          },
        },
        default: {
          type: Sequelize.BOOLEAN,
        },
        createdAt: {
          type: Sequelize.DATE,
        },
        updatedAt: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        },
      });
    });
  },

  async down() {
    // These tables are ensured conditionally; dropping them could delete pre-existing data.
  },
};
