import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, NonAttribute, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';
import { Color } from "../../color/entity";
import { Size } from "../../size/entity";
import { Product } from "../../product/entity";
import { Stock } from "../../stock/entity";
import { SizeModel } from "../../size/data";
import { ColorModel } from "../../color/data";
import { StockModel } from "../../stock/data";
import ProductModel from "../../product/data";

export class VariantModel extends Model<InferAttributes<VariantModel>, InferCreationAttributes<VariantModel>> {
    declare id: CreationOptional<string>;
    declare price: number;
    declare colorId?: string;
    declare sizeId?: string;
    declare productId: string;
    declare stockId: string;
    declare color: NonAttribute<Color>;
    declare size: NonAttribute<Size>;
    declare product: NonAttribute<Product>;
    declare image: string;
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
        type: DataTypes.UUID,
        allowNull: false
    },
    colorId: {
        type: DataTypes.UUID,
    },
    sizeId: {
        type: DataTypes.UUID,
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
});

VariantModel.belongsTo(SizeModel, { foreignKey: 'sizeId', as: 'size' });
SizeModel.hasMany(VariantModel, { foreignKey: 'sizeId', as: 'variants' });

VariantModel.belongsTo(ColorModel, { foreignKey: 'colorId', as: 'color' });
ColorModel.hasMany(VariantModel, { foreignKey: 'colorId', as: 'variants' });

VariantModel.belongsTo(StockModel, { foreignKey: 'stockId', as: 'stock' });
StockModel.hasMany(VariantModel, { foreignKey: 'stockId', as: 'variants' });

VariantModel.belongsTo(ProductModel, { foreignKey: 'productId', as: 'product' });
ProductModel.hasMany(VariantModel, { foreignKey: 'productId', as: 'variants' });
