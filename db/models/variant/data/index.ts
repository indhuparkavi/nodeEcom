import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, NonAttribute, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';
import { Color } from "../../color/entity";
import { Size } from "../../size/entity";
import { Product } from "../../product/entity";
import { Stock } from "../../stock/entity";

export class VariantModel extends Model<InferAttributes<VariantModel>, InferCreationAttributes<VariantModel>> {
    declare id: CreationOptional<string>;
    declare price: number;
    declare colorId?: string;
    declare sizeId?: string;
    declare color: NonAttribute<Color>;
    declare size: NonAttribute<Size>;
    declare product: NonAttribute<Product>;
    declare productId: string;
    declare image: string;
    declare stockId: string;
    declare stock: NonAttribute<Stock>;
    declare type: CreationOptional<string>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

VariantModel.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    image: {
        type: DataTypes.STRING,
        allowNull: false
    },
    stockId: {
        type: DataTypes.STRING,
        allowNull: false
    },
    colorId: {
        type: DataTypes.STRING,
    },
    sizeId: {
        type: DataTypes.STRING,
    },
    productId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    type: {
        type: DataTypes.STRING,
    },
    createdAt: DataTypes.DATE,
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    }
}, {
    tableName: 'variants',
    sequelize
})
