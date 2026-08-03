"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VariantModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../../../connection");
const data_1 = require("../../size/data");
const data_2 = require("../../color/data");
const data_3 = require("../../stock/data");
const data_4 = __importDefault(require("../../product/data"));
class VariantModel extends sequelize_1.Model {
}
exports.VariantModel = VariantModel;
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
    image: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    stockId: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    colorId: {
        type: sequelize_1.DataTypes.STRING,
    },
    sizeId: {
        type: sequelize_1.DataTypes.STRING,
    },
    productId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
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
    tableName: 'variants',
    sequelize: connection_1.sequelize
});
VariantModel.belongsTo(data_1.SizeModel, { foreignKey: 'sizeId' });
data_1.SizeModel.hasMany(VariantModel, { foreignKey: 'sizeId' });
VariantModel.belongsTo(data_2.ColorModel, { foreignKey: 'colorId' });
data_2.ColorModel.hasMany(VariantModel, { foreignKey: 'colorId' });
VariantModel.belongsTo(data_3.StockModel, { foreignKey: 'stockId' });
data_3.StockModel.hasMany(VariantModel, { foreignKey: 'stockId' });
VariantModel.belongsTo(data_4.default, { foreignKey: 'productId' });
data_4.default.hasMany(VariantModel, { foreignKey: 'productId' });
//# sourceMappingURL=index.js.map