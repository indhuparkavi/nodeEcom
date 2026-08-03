"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarehouseModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../../../connection");
const user_1 = __importDefault(require("../../user/data/user"));
const data_1 = require("../../location/data");
class WarehouseModel extends sequelize_1.Model {
}
exports.WarehouseModel = WarehouseModel;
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
    supervisorId: {
        type: sequelize_1.DataTypes.UUID,
    },
    locationId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'locations',
            key: 'id'
        }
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
    storageOccupied: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: false,
    },
    contactNo: {
        type: sequelize_1.DataTypes.STRING,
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
// Customer (User) -> Order
WarehouseModel.belongsTo(user_1.default, {
    foreignKey: 'supervisorId',
    as: 'users'
});
user_1.default.hasMany(WarehouseModel, {
    foreignKey: 'supervisorId',
    as: 'orders'
});
WarehouseModel.belongsTo(data_1.LocationModel, {
    foreignKey: 'locationId',
    as: 'locations'
});
data_1.LocationModel.hasMany(WarehouseModel, {
    foreignKey: 'locationId',
    as: 'locations'
});
//# sourceMappingURL=index.js.map