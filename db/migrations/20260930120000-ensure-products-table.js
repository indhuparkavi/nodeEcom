'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface) {
        await queryInterface.sequelize.query(`
            CREATE TABLE IF NOT EXISTS "products" (
                "id" UUID NOT NULL PRIMARY KEY,
                "subCategoryId" UUID NOT NULL,
                "name" VARCHAR(200) NOT NULL,
                "description" VARCHAR(255) NOT NULL,
                "type" VARCHAR(255),
                "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
                "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
            );
        `);
    },

    async down() { },
};