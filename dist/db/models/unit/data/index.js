"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../../../connection");
const data_1 = require("../../warehouse/data");
class UnitModel extends sequelize_1.Model {
}
exports.UnitModel = UnitModel;
UnitModel.init({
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
    storageType: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.STRING),
        allowNull: false,
    },
    status: {
        type: sequelize_1.DataTypes.STRING,
    },
    storageCapacity: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: false,
    },
    storageAvailable: {
        type: sequelize_1.DataTypes.FLOAT,
    },
    warehouseId: {
        type: sequelize_1.DataTypes.UUID,
    },
    createdAt: sequelize_1.DataTypes.DATE,
    updatedAt: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    }
}, {
    tableName: 'units',
    sequelize: connection_1.sequelize
});
UnitModel.belongsTo(data_1.WarehouseModel, { foreignKey: "warehouseId" });
data_1.WarehouseModel.hasMany(UnitModel, { foreignKey: "warehouseId" });
//# sourceMappingURL=index.js.map