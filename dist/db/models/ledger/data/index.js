"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressModel = exports.LedgerModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../../../connection");
class LedgerModel extends sequelize_1.Model {
}
exports.LedgerModel = LedgerModel;
exports.AddressModel = LedgerModel;
LedgerModel.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        defaultValue: sequelize_1.UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    productId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
    },
    quantity: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: false,
    },
    price: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: false,
    },
    uom: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    orderNo: {
        type: sequelize_1.DataTypes.STRING,
    },
    serialNumber: {
        type: sequelize_1.DataTypes.STRING,
    },
    expiredDate: {
        type: sequelize_1.DataTypes.DATE,
    },
    deliveredDate: {
        type: sequelize_1.DataTypes.DATE,
    },
    createdBy: {
        type: sequelize_1.DataTypes.UUID,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT,
    },
    locationType: {
        type: sequelize_1.DataTypes.STRING,
    },
    locationId: {
        type: sequelize_1.DataTypes.UUID,
    },
    type: {
        type: sequelize_1.DataTypes.STRING,
    },
    createdAt: sequelize_1.DataTypes.DATE,
    updatedAt: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    }
}, {
    tableName: 'ledgers',
    sequelize: connection_1.sequelize
});
//# sourceMappingURL=index.js.map