import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, NonAttribute, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';
import { Address } from "../../address/entity";

export class LocationModel extends Model<InferAttributes<LocationModel>, InferCreationAttributes<LocationModel>> {
    declare id: CreationOptional<string>;
    declare locationName: string;
    declare locationType: 'WAREHOUSE' | 'SHOP';
    declare addressId: string;
    declare address: NonAttribute<Address>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

LocationModel.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    locationName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    locationType: {
        type: DataTypes.ENUM('WAREHOUSE', 'SHOP'),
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
