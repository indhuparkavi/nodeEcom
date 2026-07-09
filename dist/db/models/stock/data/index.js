"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressModel = exports.StockModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../../../connection");
class StockModel extends sequelize_1.Model {
}
exports.StockModel = StockModel;
exports.AddressModel = StockModel;
StockModel.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        defaultValue: sequelize_1.UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    quantityTotal: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: false,
    },
    quantityAvailable: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: false,
    },
    quantityReserved: {
        type: sequelize_1.DataTypes.FLOAT,
    },
    quantityOrdered: {
        type: sequelize_1.DataTypes.FLOAT,
    },
    productId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
    },
    unitId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
    },
    status: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    createdAt: sequelize_1.DataTypes.DATE,
    updatedAt: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    }
}, {
    tableName: 'stocks',
    sequelize: connection_1.sequelize
});
//# sourceMappingURL=index.js.map