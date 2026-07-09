"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressModel = exports.UnitModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../../../connection");
class UnitModel extends sequelize_1.Model {
}
exports.UnitModel = UnitModel;
exports.AddressModel = UnitModel;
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
    aisle: {
        type: sequelize_1.DataTypes.STRING,
    },
    shelf: {
        type: sequelize_1.DataTypes.STRING,
    },
    storageCapacity: {
        type: sequelize_1.DataTypes.FLOAT,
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
//# sourceMappingURL=index.js.map