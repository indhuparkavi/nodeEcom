import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, NonAttribute, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';
import { Address } from "../../address/entity";
import { AddressModel } from "../../address/data";

export class LocationModel extends Model<InferAttributes<LocationModel>, InferCreationAttributes<LocationModel>> {
    declare id: CreationOptional<string>;
    declare name: string;
    declare locationType: 'UNIT' | 'SHOP';
    declare addressId: string;
    declare address: NonAttribute<Address>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
    declare locationId?: string; //UnitID
}

LocationModel.init({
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
    locationId: {
        type: DataTypes.UUID,
    },
    locationType: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    addressId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'addresses',
            key: 'id'
        }
    },
    createdAt: DataTypes.DATE,
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    }
}, {
    tableName: 'locations',
    sequelize
})

LocationModel.belongsTo(AddressModel, {
    foreignKey: 'addressId',
    as: 'address',
});
