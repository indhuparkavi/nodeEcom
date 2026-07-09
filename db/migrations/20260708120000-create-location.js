'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => queryInterface.sequelize.transaction(
    async (transaction) => {
      await queryInterface.createTable('locations', {
        id: {
          type: Sequelize.UUID,
          allowNull: false,
          primaryKey: true,
          defaultValue: Sequelize.UUIDV4,
        },
        locationName: {
          type: Sequelize.STRING,
          allowNull: false
        },
        locationType: {
          type: Sequelize.ENUM('WAREHOUSE', 'SHOP'),
          allowNull: false
        },
        addressId: {
          type: Sequelize.UUID,
          allowNull: false,
          references: {
            model: 'addresses',
            key: 'id'
          },
          onDelete: 'RESTRICT'
        },
        createdAt: {
          type: Sequelize.DATE,
          allowNull: false,
        },
        updatedAt: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        }
      }, { transaction });
    }
  ),

  async down(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(
      async (transaction) => {
        await queryInterface.dropTable('locations', { transaction });
      }
    );
  }
};
