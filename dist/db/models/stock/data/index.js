"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../../../connection");
const data_1 = require("../../location/data");
const data_2 = __importDefault(require("../../product/data"));
class StockModel extends sequelize_1.Model {
}
exports.StockModel = StockModel;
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
StockModel.belongsTo(data_1.LocationModel, { foreignKey: "stockId" });
data_1.LocationModel.hasMany(StockModel, { foreignKey: "stockId" });
StockModel.belongsTo(data_2.default, { foreignKey: "productId" });
data_2.default.hasMany(StockModel, { foreignKey: "productId" });
//# sourceMappingURL=index.js.map