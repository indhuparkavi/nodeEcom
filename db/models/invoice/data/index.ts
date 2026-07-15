import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, NonAttribute } from "sequelize";
import { sequelize } from '../../../connection';
import { User } from "../../user/entity";
import UserModel from "../../user/data/user";
import { Order } from "../../order/entity";
import { Location } from "../../location/entity";
import { Ledger } from "../../ledger/entity";
import { Product } from "../../product/entity";

class InvoiceModel extends Model<InferAttributes<InvoiceModel>, InferCreationAttributes<InvoiceModel>> {
    declare id: CreationOptional<string>;
    declare invoiceNo: string;
    declare productId: string;
    declare quantity: number;
    declare orderId: CreationOptional<string>;
    declare locationId: CreationOptional<string>;
    declare expireDate?: CreationOptional<string>;;
    declare ledgerId?: CreationOptional<string>;;
    declare order: NonAttribute<Order>;
    declare location: NonAttribute<Location>
    declare ledger: NonAttribute<Ledger>;
    declare product: NonAttribute<Product>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
    declare createdBy: string;
    declare creatorType: "User" | "Employee";
}

InvoiceModel.init({
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4
    },
    invoiceNo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    productId: {
        type: DataTypes.UUID,
        allowNull: false
    },
    ledgerId: {
        type: DataTypes.UUID,
    },
    expireDate: {
        type: DataTypes.DATE,
    },
    quantity: {
        type: DataTypes.NUMBER,
        allowNull: false
    },
    locationId: {
        type: DataTypes.UUID,
    },
    orderId: {
        type: DataTypes.UUID,
    },
    createdBy: {
        type: DataTypes.UUID,
        allowNull: false
    },
    creatorType: {
        type: DataTypes.UUID,
        allowNull: false
    },
    createdAt: DataTypes.DATE,
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
}, {
    tableName: 'invoices',
    sequelize
});

export default InvoiceModel;

UserModel.hasMany(InvoiceModel, { foreignKey: 'userId' });
InvoiceModel.belongsTo(UserModel, { foreignKey: 'userId' });
