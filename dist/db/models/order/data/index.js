"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const connection_1 = require("../../../connection");
const user_1 = __importDefault(require("../../user/data/user"));
const data_1 = __importDefault(require("../../delivery/data"));
const data_2 = __importDefault(require("../../invoice/data"));
const data_3 = require("../../location/data");
class OrderModel extends sequelize_1.Model {
}
OrderModel.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: sequelize_1.DataTypes.UUIDV4
    },
    orderNo: {
        type: sequelize_1.DataTypes.STRING(200),
        allowNull: false
    },
    quantity: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false
    },
    price: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false
    },
    status: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    orderedBy: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false
    },
    orderType: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    supplierName: {
        type: sequelize_1.DataTypes.STRING,
    },
    fromLocationId: {
        type: sequelize_1.DataTypes.UUID,
    },
    toLocationId: {
        type: sequelize_1.DataTypes.UUID,
    },
    orderedDate: sequelize_1.DataTypes.DATE,
    updatedAt: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize_1.DataTypes.NOW
    },
}, {
    tableName: 'orders',
    timestamps: false,
    sequelize: connection_1.sequelize
});
exports.default = OrderModel;
// Customer (User) -> Order
OrderModel.belongsTo(user_1.default, {
    foreignKey: 'createdBy',
    as: 'user'
});
user_1.default.hasMany(OrderModel, {
    foreignKey: 'createdBy',
    as: 'orders'
});
// Order -> Invoice
OrderModel.hasMany(data_2.default, {
    foreignKey: 'orderId'
});
data_2.default.belongsTo(OrderModel, {
    foreignKey: 'orderId'
});
// Order -> Delivery
OrderModel.hasMany(data_1.default, {
    foreignKey: 'orderId'
});
data_1.default.belongsTo(OrderModel, {
    foreignKey: 'orderId'
});
// Order -> Location
OrderModel.hasMany(data_1.default, {
    foreignKey: 'orderId'
});
data_1.default.belongsTo(OrderModel, {
    foreignKey: 'orderId'
});
OrderModel.belongsTo(data_3.LocationModel, {
    foreignKey: 'fromLocationId',
    as: 'fromLocation'
});
OrderModel.belongsTo(data_3.LocationModel, {
    foreignKey: 'toLocationId',
    as: 'toLocation'
});
data_3.LocationModel.hasMany(OrderModel, {
    foreignKey: 'fromLocationId',
    as: 'fromOrders'
});
data_3.LocationModel.hasMany(OrderModel, {
    foreignKey: 'toLocationId',
    as: 'toOrders'
});
//# sourceMappingURL=index.js.map