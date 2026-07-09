import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model } from 'sequelize';
import { sequelize } from '../../../connection';

export class EmployeeModel extends Model<InferAttributes<EmployeeModel>, InferCreationAttributes<EmployeeModel>> {
    declare id: CreationOptional<string>;
    declare name: string;
    declare contact: string;
    declare roleId: string;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
    declare deletedAt: CreationOptional<Date>;
}

EmployeeModel.init({
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4
    },
    name: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    contact: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    roleId: {
        type: DataTypes.UUID,
        allowNull: false
    },
    createdAt: DataTypes.DATE,
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    },
    deletedAt: DataTypes.DATE,
}, {
    tableName: 'employees',
    sequelize,
    paranoid: true
})

export default EmployeeModel;
