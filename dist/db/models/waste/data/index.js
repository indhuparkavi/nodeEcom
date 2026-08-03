"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WasteModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../../../connection");
class WasteModel extends sequelize_1.Model {
}
exports.WasteModel = WasteModel;
WasteModel.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        defaultValue: sequelize_1.UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    wasteType: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    supervisorId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
    },
    quantity: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    cost: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: false,
    },
    productId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
    },
    ledgerId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
    },
    locationId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
    },
    default: {
        type: sequelize_1.DataTypes.BOOLEAN,
    },
    createdAt: sequelize_1.DataTypes.DATE,
    updatedAt: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    }
}, {
    tableName: 'wastes',
    sequelize: connection_1.sequelize
});
//# sourceMappingURL=index.js.map