'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    up: (queryInterface, Sequelize) => queryInterface.sequelize.transaction(
        async (transaction) => {
            await queryInterface.createTable('employees', {
                id: {
                    type: Sequelize.UUID,
                    allowNull: false,
                    primaryKey: true,
                    defaultValue: Sequelize.UUIDV4,
                },
                name: {
                    type: Sequelize.STRING(200),
                    allowNull: false,
                },
                contact: {
                    type: Sequelize.STRING(50),
                    allowNull: false,
                },
                roleId: {
                    type: Sequelize.UUID,
                    allowNull: false,
                },
                createdAt: {
                    type: Sequelize.DATE,
                    allowNull: false,
                },
                updatedAt: {
                    type: Sequelize.DATE,
                    allowNull: false,
                    defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
                },
                deletedAt: {
                    type: Sequelize.DATE,
                    allowNull: true
                }
            }, { transaction });
        }
    ),

    async down(queryInterface, Sequelize) {
        return queryInterface.sequelize.transaction(
            async (transaction) => {
                await queryInterface.dropTable('employees', { transaction });
            }
        );
    }
};
