import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, NonAttribute, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';

export class SizeModel extends Model<InferAttributes<SizeModel>, InferCreationAttributes<SizeModel>> {
    declare id: CreationOptional<string>;
    declare name: string;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

SizeModel.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    name: {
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
    tableName: 'size',
    sequelize
})
