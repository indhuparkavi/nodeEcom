import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, NonAttribute } from 'sequelize';
import { sequelize } from '../../../connection';
import { Role } from '../../role/entity';
import { Address } from '../../address/entity';
import { Profile } from '../../profile/entity';

export class EmployeeModel extends Model<InferAttributes<EmployeeModel>, InferCreationAttributes<EmployeeModel>> {
    declare id: CreationOptional<string>;
    declare name: string;
    declare contact: string;
    declare roleId: CreationOptional<string>;
    declare addressId: CreationOptional<string>;
    declare profileId: CreationOptional<string>;
    declare role: NonAttribute<Role>;
    declare address: NonAttribute<Address>;
    declare profile: NonAttribute<Profile>;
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
    addressId: {
        type: DataTypes.UUID,
    },
    profileId: {
        type: DataTypes.UUID,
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
