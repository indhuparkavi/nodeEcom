'use strict';

const { randomUUID } = require('crypto');
const bcrypt = require('bcrypt');

const contact = '9876598765';
const roleName = 'admin';

module.exports = {
    async up(queryInterface) {
        const transaction = await queryInterface.sequelize.transaction();

        try {
            const existingAuth = await queryInterface.sequelize.query(
                'SELECT id FROM auth WHERE contact = :contact LIMIT 1',
                {
                    replacements: { contact },
                    transaction,
                    type: queryInterface.sequelize.QueryTypes.SELECT,
                }
            );

            if (existingAuth.length) {
                await transaction.commit();
                return;
            }

            const password = process.env.ADMIN_SEED_PASSWORD;
            if (!password) {
                throw new Error('ADMIN_SEED_PASSWORD must be set to seed the admin account.');
            }

            // const existingRole = await queryInterface.sequelize.query(
            //     'SELECT id FROM roles WHERE name = :name LIMIT 1',
            //     {
            //         replacements: { name: roleName, id: "b78d0a8b-098e-44c8-83ea-e01b4142a122" },
            //         transaction,
            //         type: queryInterface.sequelize.QueryTypes.SELECT,
            //     }
            // );
            const roleId = "b78d0a8b-098e-44c8-83ea-e01b4142a122"

            // if (!existingRole.length) {
            //     await queryInterface.bulkInsert('roles', [{
            //         id: roleId,
            //         name: roleName,
            //         createdAt: new Date(),
            //         updatedAt: new Date(),
            //     }], { transaction });
            // }

            const userId = randomUUID();
            const now = new Date();
            const hashedPassword = await bcrypt.hash(password, 10);

            await queryInterface.bulkInsert('users', [{
                id: userId,
                roleId,
                active: true,
                createdAt: now,
                updatedAt: now,
            }], { transaction });

            await queryInterface.bulkInsert('auth', [{
                id: randomUUID(),
                userId,
                contact,
                password: hashedPassword,
                createdAt: now,
                updatedAt: now,
            }], { transaction });

            await transaction.commit();
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    },

    async down(queryInterface) {
        const transaction = await queryInterface.sequelize.transaction();

        try {
            const existingAuth = await queryInterface.sequelize.query(
                'SELECT "userId" FROM auth WHERE contact = :contact LIMIT 1',
                {
                    replacements: { contact },
                    transaction,
                    type: queryInterface.sequelize.QueryTypes.SELECT,
                }
            );

            if (existingAuth.length) {
                await queryInterface.bulkDelete('auth', { contact }, { transaction });
                await queryInterface.bulkDelete(
                    'users',
                    { id: existingAuth[0].userId },
                    { transaction }
                );
            }

            await transaction.commit();
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    },
};
