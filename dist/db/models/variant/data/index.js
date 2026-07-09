"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressModel = exports.VariantModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../../../connection");
class VariantModel extends sequelize_1.Model {
}
exports.VariantModel = VariantModel;
exports.AddressModel = VariantModel;
VariantModel.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        defaultValue: sequelize_1.UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    price: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: false,
    },
    color: {
        type: sequelize_1.DataTypes.STRING,
    },
    size: {
        type: sequelize_1.DataTypes.STRING,
    },
    productId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
    },
    createdAt: sequelize_1.DataTypes.DATE,
    updatedAt: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    }
}, {
    tableName: 'variants',
    sequelize: connection_1.sequelize
});
//# sourceMappingURL=index.js.map