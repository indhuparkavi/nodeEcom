import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, NonAttribute } from "sequelize";
import { sequelize } from '../../../connection';
import UserModel from "../../user/data/user";
import Delivery from "../../delivery/data";
import { User } from "../../user/entity";
import InvoiceModel from "../../invoice/data";
import { LocationModel } from "../../location/data";
import { OrderStatus } from "../entity";

class OrderModel extends Model<InferAttributes<OrderModel>, InferCreationAttributes<OrderModel>> {
    declare id: CreationOptional<string>;
    declare orderNo: string;
    declare createdByUser: NonAttribute<User>;
    declare quantity: number;
    declare status: OrderStatus;
    declare price: number;
    declare orderedDate: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
    declare orderType: 'Purchase' | 'Transfer' | 'Sales' | 'Warehouse' | 'Shop' | 'Ecommerce'
    declare supplierName: CreationOptional<string>;
    declare productId: CreationOptional<string>;
    declare orderedBy: CreationOptional<string | null>;
    declare createdBy: CreationOptional<string>;
    declare fromLocationId: CreationOptional<string>;
    declare toLocationId: CreationOptional<string>;
    declare paymentMethod: CreationOptional<string | null>;
    declare transactionId: CreationOptional<string | null>;
}


OrderModel.init({
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4
    },
    orderNo: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    price: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false
    },
    orderedBy: {
        type: DataTypes.UUID,
        allowNull: true
    },
    createdBy: {
        type: DataTypes.UUID,
        allowNull: false
    },
    productId: {
        type: DataTypes.UUID,
        allowNull: true
    },
    orderType: {
        type: DataTypes.STRING,
        allowNull: false
    },
    supplierName: {
        type: DataTypes.STRING,
    },
    fromLocationId: {
        type: DataTypes.UUID,
    },
    toLocationId: {
        type: DataTypes.UUID,
    },
    paymentMethod: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    transactionId: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    orderedDate: DataTypes.DATE,
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
}, {
    tableName: 'orders',
    timestamps: false,
    sequelize
});

export default OrderModel;

// Customer (User) -> Order
OrderModel.belongsTo(UserModel, {
    foreignKey: 'createdBy',
    as: 'user'
});

UserModel.hasMany(OrderModel, {
    foreignKey: 'createdBy',
    as: 'orders'
});

// Order -> Invoice
OrderModel.hasMany(InvoiceModel, {
    foreignKey: 'orderId'
});

InvoiceModel.belongsTo(OrderModel, {
    foreignKey: 'orderId'
});

// Order -> Delivery
OrderModel.hasMany(Delivery, {
    foreignKey: 'orderId'
});

Delivery.belongsTo(OrderModel, {
    foreignKey: 'orderId'
});

// Order -> Location
OrderModel.hasMany(Delivery, {
    foreignKey: 'orderId'
});

Delivery.belongsTo(OrderModel, {
    foreignKey: 'orderId'
});

OrderModel.belongsTo(LocationModel, {
    foreignKey: 'fromLocationId',
    as: 'fromLocation'
});

OrderModel.belongsTo(LocationModel, {
    foreignKey: 'toLocationId',
    as: 'toLocation'
});

LocationModel.hasMany(OrderModel, {
    foreignKey: 'fromLocationId',
    as: 'fromOrders'
});

LocationModel.hasMany(OrderModel, {
    foreignKey: 'toLocationId',
    as: 'toOrders'
});