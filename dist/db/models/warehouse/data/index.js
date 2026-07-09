"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressModel = exports.WarehouseModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../../../connection");
class WarehouseModel extends sequelize_1.Model {
}
exports.WarehouseModel = WarehouseModel;
exports.AddressModel = WarehouseModel;
WarehouseModel.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        defaultValue: sequelize_1.UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    name: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    location: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    status: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    storageCapacity: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: false,
    },
    storageAvailable: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: false,
    },
    contactNo: {
        type: sequelize_1.DataTypes.STRING,
    },
    supervisorId: {
        type: sequelize_1.DataTypes.UUID,
    },
    createdAt: sequelize_1.DataTypes.DATE,
    updatedAt: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    }
}, {
    tableName: 'warehouses',
    sequelize: connection_1.sequelize
});
//# sourceMappingURL=index.js.map