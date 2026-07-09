import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';

export class UnitModel extends Model<InferAttributes<UnitModel>, InferCreationAttributes<UnitModel>> {
    declare id: CreationOptional<string>;
    declare name: string;
    declare storageType: string[];
    declare aisle?: string;
    declare shelf?: string;
    declare storageCapacity?: number;
    declare storageAvailable?: number;
    declare warehouseId?: string;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

UnitModel.init({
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
    storageType: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
    },
    aisle: {
        type: DataTypes.STRING,
    },
    shelf: {
        type: DataTypes.STRING,
    },
    storageCapacity: {
        type: DataTypes.FLOAT,
    },
    storageAvailable: {
        type: DataTypes.FLOAT,
    },
    warehouseId: {
        type: DataTypes.UUID,
    },
    createdAt: DataTypes.DATE,
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    }
}, {
    tableName: 'units',
    sequelize
})
