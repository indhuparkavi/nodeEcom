import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, NonAttribute, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';
import { User } from "../../user/entity";
import { Address } from "../../address/entity";
import UserModel from "../../user/data/user";
import { AddressModel } from "../../address/data";

export class UserAddressModel extends Model<InferAttributes<UserAddressModel>, InferCreationAttributes<UserAddressModel>> {
    declare id: CreationOptional<string>;
    declare userId: string;
    declare addressId: string;
    declare isDefault: boolean;
    declare user: NonAttribute<User>;
    declare address: NonAttribute<Address>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

UserAddressModel.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: false
    },
    addressId: {
        type: DataTypes.UUID,
        allowNull: false
    },
    isDefault: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    createdAt: DataTypes.DATE,
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'user_addresses',
    sequelize
});

export default UserAddressModel;


// User ↔ Address through UserAddress
UserModel.belongsToMany(AddressModel, {
    through: UserAddressModel,
    foreignKey: 'userId',
    otherKey: 'addressId',
    as: 'addresses'
});

AddressModel.belongsToMany(UserModel, {
    through: UserAddressModel,
    foreignKey: 'addressId',
    otherKey: 'userId',
    as: 'users'
});

// Direct join-row access for the junction model
UserAddressModel.belongsTo(UserModel, { foreignKey: 'userId', as: 'user' });
UserAddressModel.belongsTo(AddressModel, { foreignKey: 'addressId', as: 'address' });
UserModel.hasMany(UserAddressModel, { foreignKey: 'userId', as: 'userAddresses' });
AddressModel.hasMany(UserAddressModel, { foreignKey: 'addressId', as: 'userAddresses' });