import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';
import { LocationModel } from "../../location/data";
import ProductModel from "../../product/data";

export class StockModel extends Model<InferAttributes<StockModel>, InferCreationAttributes<StockModel>> {
    declare id: CreationOptional<string>;
    declare quantityTotal: number;
    declare quantityAvailable: number;
    declare quantityReserved?: number;
    declare quantityOrdered?: number;
    declare productId: string;
    declare locationId: string;
    declare status: string;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

StockModel.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    quantityTotal: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    quantityAvailable: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    quantityReserved: {
        type: DataTypes.FLOAT,
    },
    quantityOrdered: {
        type: DataTypes.FLOAT,
    },
    productId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    locationId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'locations',
            key: 'id'
        }
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    createdAt: DataTypes.DATE,
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    }
}, {
    tableName: 'stocks',
    sequelize
});

StockModel.belongsTo(LocationModel, { foreignKey: "locationId", as: "location" });
LocationModel.hasMany(StockModel, { foreignKey: "locationId", as: "stocks" });

StockModel.belongsTo(ProductModel, { foreignKey: "productId", as: "product" });
ProductModel.hasMany(StockModel, { foreignKey: "productId", as: "stocks" });