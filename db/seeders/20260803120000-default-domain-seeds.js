'use strict';

const { randomUUID } = require('crypto');

module.exports = {
    async up(queryInterface) {
        const transaction = await queryInterface.sequelize.transaction();

        try {
            const roleNames = ['StoreKeeper', 'ShopKeeper'];
            for (const name of roleNames) {
                const existing = await queryInterface.sequelize.query(
                    'SELECT id FROM roles WHERE name = :name LIMIT 1',
                    { replacements: { name }, transaction, type: queryInterface.sequelize.QueryTypes.SELECT }
                );
                if (!existing.length) {
                    await queryInterface.bulkInsert('roles', [{ id: randomUUID(), name, createdAt: new Date(), updatedAt: new Date() }], { transaction });
                }
            }

            const sizeNames = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
            for (const name of sizeNames) {
                const existing = await queryInterface.sequelize.query(
                    'SELECT id FROM size WHERE name = :name LIMIT 1',
                    { replacements: { name }, transaction, type: queryInterface.sequelize.QueryTypes.SELECT }
                );
                if (!existing.length) {
                    await queryInterface.bulkInsert('size', [{ id: randomUUID(), name, createdAt: new Date(), updatedAt: new Date() }], { transaction });
                }
            }

            const colorNames = ['Black', 'White', 'Blue', 'Green', 'Red', 'Yellow', 'Grey', 'Brown', 'Purple', 'Orange'];
            for (const name of colorNames) {
                const existing = await queryInterface.sequelize.query(
                    'SELECT id FROM color WHERE name = :name LIMIT 1',
                    { replacements: { name }, transaction, type: queryInterface.sequelize.QueryTypes.SELECT }
                );
                if (!existing.length) {
                    await queryInterface.bulkInsert('color', [{ id: randomUUID(), name, createdAt: new Date(), updatedAt: new Date() }], { transaction });
                }
            }

            await transaction.commit();
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    },

    async down(queryInterface) {
        const transaction = await queryInterface.sequelize.transaction();

        try {
            await queryInterface.bulkDelete('roles', { name: ['StoreKeeper', 'ShopKeeper'] }, { transaction });
            await queryInterface.bulkDelete('size', { name: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] }, { transaction });
            await queryInterface.bulkDelete('color', { name: ['Black', 'White', 'Blue', 'Green', 'Red', 'Yellow', 'Grey', 'Brown', 'Purple', 'Orange'] }, { transaction });
            await transaction.commit();
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }
};
