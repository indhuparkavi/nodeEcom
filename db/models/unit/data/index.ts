import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, NonAttribute, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';
import { UnitLocation } from "../../unitLocation/entity";
import { WarehouseModel } from "../../warehouse/data";

export class UnitModel extends Model<InferAttributes<UnitModel>, InferCreationAttributes<UnitModel>> {
    declare id: CreationOptional<string>;
    declare name: string;
    declare storageType: string[];
    declare storageCapacity: number;
    declare storageAvailable?: number;
    declare warehouseId?: string;
    declare status: "Active" | "InActive" | "Maintence";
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
    status: {
        type: DataTypes.STRING,
    },
    storageCapacity: {
        type: DataTypes.FLOAT,
        allowNull: false,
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

UnitModel.belongsTo(WarehouseModel, { foreignKey: "warehouseId" });
WarehouseModel.hasMany(UnitModel, { foreignKey: "warehouseId" });
