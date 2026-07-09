import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';

export class VariantModel extends Model<InferAttributes<VariantModel>, InferCreationAttributes<VariantModel>> {
    declare id: CreationOptional<string>;
    declare price: number;
    declare color?: string;
    declare size?: string;
    declare productId: string;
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
    color: {
        type: DataTypes.STRING,
    },
    size: {
        type: DataTypes.STRING,
    },
    productId: {
        type: DataTypes.UUID,
        allowNull: false,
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
