import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, NonAttribute, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';
import { Location } from "../../location/entity";
import { User } from "../../user/entity";
import UserModel from "../../user/data/user";
import { LocationModel } from "../../location/data";

export class WarehouseModel extends Model<InferAttributes<WarehouseModel>, InferCreationAttributes<WarehouseModel>> {
    declare id: CreationOptional<string>;
    declare name: string;
    declare locationId: string;
    declare status: "Active" | "InActive";
    declare storageCapacity: number;
    declare storageAvailable: number;
    declare storageOccupied: number;
    declare contactNo?: string;
    declare supervisorId: CreationOptional<string | null>;
    declare supervisor: NonAttribute<User>;
    declare location: NonAttribute<Location>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

WarehouseModel.init({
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
    supervisorId: {
        type: DataTypes.UUID,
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
        type: DataTypes.ENUM("Active", "InActive"),
        allowNull: false,
    },
    storageCapacity: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    storageAvailable: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    storageOccupied: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    contactNo: {
        type: DataTypes.STRING,
    },
    createdAt: DataTypes.DATE,
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    }
}, {
    tableName: 'warehouses',
    sequelize
})

// Customer (User) -> Order
WarehouseModel.belongsTo(UserModel, {
    foreignKey: 'supervisorId',
    as: 'supervisor'
});

UserModel.hasMany(WarehouseModel, {
    foreignKey: 'supervisorId',
    as: 'warehouses'
});

WarehouseModel.belongsTo(LocationModel, {
    foreignKey: 'locationId',
    as: 'location'
});

LocationModel.hasMany(WarehouseModel, {
    foreignKey: 'locationId',
    as: 'warehouses'
})
