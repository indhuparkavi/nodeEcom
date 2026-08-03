'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        return queryInterface.sequelize.transaction(async (transaction) => {
            const ensureTable = async (tableName, definition) => {
                try {
                    await queryInterface.describeTable(tableName, { transaction });
                    return;
                } catch (error) {
                    await queryInterface.createTable(tableName, definition, { transaction });
                }
            };

            await ensureTable('roles', {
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
                deletedAt: {
                    type: Sequelize.DATE,
                },
            });

            await ensureTable('size', {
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
            });

            await ensureTable('color', {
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
            });

            await ensureTable('categories', {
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
            });

            await ensureTable('subCategories', {
                id: {
                    type: Sequelize.UUID,
                    allowNull: false,
                    primaryKey: true,
                    defaultValue: Sequelize.UUIDV4,
                },
                categoryId: {
                    type: Sequelize.UUID,
                    allowNull: false,
                },
                name: {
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
            });

            await ensureTable('products', {
                id: {
                    type: Sequelize.UUID,
                    allowNull: false,
                    primaryKey: true,
                    defaultValue: Sequelize.UUIDV4,
                },
                subCategoryId: {
                    type: Sequelize.UUID,
                    allowNull: false,
                },
                name: {
                    type: Sequelize.STRING(200),
                    allowNull: false,
                },
                description: {
                    type: Sequelize.STRING,
                    allowNull: false,
                },
                type: {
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
            });

            await ensureTable('stocks', {
                id: {
                    type: Sequelize.UUID,
                    allowNull: false,
                    primaryKey: true,
                    defaultValue: Sequelize.UUIDV4,
                },
                quantityTotal: {
                    type: Sequelize.FLOAT,
                    allowNull: false,
                },
                quantityAvailable: {
                    type: Sequelize.FLOAT,
                    allowNull: false,
                },
                quantityReserved: {
                    type: Sequelize.FLOAT,
                    defaultValue: 0,
                },
                quantityOrdered: {
                    type: Sequelize.FLOAT,
                    defaultValue: 0,
                },
                productId: {
                    type: Sequelize.UUID,
                    allowNull: false,
                },
                locationId: {
                    type: Sequelize.UUID,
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
            });

            await ensureTable('variants', {
                id: {
                    type: Sequelize.UUID,
                    allowNull: false,
                    primaryKey: true,
                    defaultValue: Sequelize.UUIDV4,
                },
                price: {
                    type: Sequelize.FLOAT,
                    allowNull: false,
                },
                image: {
                    type: Sequelize.STRING,
                    allowNull: false,
                },
                stockId: {
                    type: Sequelize.STRING,
                    allowNull: false,
                },
                colorId: {
                    type: Sequelize.STRING,
                },
                sizeId: {
                    type: Sequelize.STRING,
                },
                productId: {
                    type: Sequelize.UUID,
                    allowNull: false,
                },
                type: {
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
            });

            await ensureTable('warehouses', {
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
            });

            await ensureTable('shops', {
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
            });

            await ensureTable('orders', {
                id: {
                    type: Sequelize.UUID,
                    allowNull: false,
                    primaryKey: true,
                    defaultValue: Sequelize.UUIDV4,
                },
                orderNo: {
                    type: Sequelize.STRING,
                    allowNull: false,
                },
                orderType: {
                    type: Sequelize.STRING,
                    allowNull: false,
                    defaultValue: 'Sales',
                },
                status: {
                    type: Sequelize.STRING,
                    allowNull: false,
                    defaultValue: 'Draft',
                },
                quantity: {
                    type: Sequelize.FLOAT,
                    allowNull: false,
                    defaultValue: 1,
                },
                price: {
                    type: Sequelize.FLOAT,
                    allowNull: false,
                    defaultValue: 0,
                },
                createdBy: {
                    type: Sequelize.UUID,
                },
                orderedBy: {
                    type: Sequelize.UUID,
                },
                productId: {
                    type: Sequelize.UUID,
                },
                supplierName: {
                    type: Sequelize.STRING,
                },
                fromLocationId: {
                    type: Sequelize.UUID,
                },
                toLocationId: {
                    type: Sequelize.UUID,
                },
                orderedDate: {
                    type: Sequelize.DATE,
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
            });

            await ensureTable('invoices', {
                id: {
                    type: Sequelize.UUID,
                    allowNull: false,
                    primaryKey: true,
                    defaultValue: Sequelize.UUIDV4,
                },
                invoiceNo: {
                    type: Sequelize.STRING,
                    allowNull: false,
                },
                orderId: {
                    type: Sequelize.UUID,
                },
                productId: {
                    type: Sequelize.UUID,
                },
                quantity: {
                    type: Sequelize.FLOAT,
                    defaultValue: 1,
                },
                createdBy: {
                    type: Sequelize.UUID,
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
            });

            await ensureTable('payments', {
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
                invoiceId: {
                    type: Sequelize.UUID,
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
            });

            await ensureTable('deliveries', {
                id: {
                    type: Sequelize.UUID,
                    allowNull: false,
                    primaryKey: true,
                    defaultValue: Sequelize.UUIDV4,
                },
                orderId: {
                    type: Sequelize.UUID,
                },
                status: {
                    type: Sequelize.STRING,
                    allowNull: false,
                },
                trackingId: {
                    type: Sequelize.STRING,
                },
                estimatedDate: {
                    type: Sequelize.DATE,
                },
                deliveriedDate: {
                    type: Sequelize.DATE,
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
            });

            await ensureTable('ledgers', {
                id: {
                    type: Sequelize.UUID,
                    allowNull: false,
                    primaryKey: true,
                    defaultValue: Sequelize.UUIDV4,
                },
                productId: {
                    type: Sequelize.UUID,
                    allowNull: false,
                },
                quantity: {
                    type: Sequelize.FLOAT,
                    allowNull: false,
                },
                price: {
                    type: Sequelize.FLOAT,
                    allowNull: false,
                },
                uom: {
                    type: Sequelize.STRING,
                    allowNull: false,
                },
                orderNo: {
                    type: Sequelize.STRING,
                },
                description: {
                    type: Sequelize.TEXT,
                },
                locationId: {
                    type: Sequelize.UUID,
                },
                locationType: {
                    type: Sequelize.STRING,
                },
                type: {
                    type: Sequelize.STRING,
                },
                createdBy: {
                    type: Sequelize.UUID,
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
            });
        });
    },

    async down(queryInterface) {
        return queryInterface.sequelize.transaction(async (transaction) => {
            const tables = ['roles', 'size', 'color', 'categories', 'subCategories', 'products', 'stocks', 'variants', 'warehouses', 'shops', 'orders', 'invoices', 'payments', 'deliveries', 'ledgers'];
            for (const tableName of tables) {
                try {
                    await queryInterface.dropTable(tableName, { transaction });
                } catch (error) {
                    // ignore missing tables during rollback
                }
            }
        });
    },
};
