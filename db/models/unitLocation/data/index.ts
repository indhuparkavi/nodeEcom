import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, NonAttribute, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';
import { UnitModel } from "../../unit/data";

export class UnitLocationModel extends Model<InferAttributes<UnitLocationModel>, InferCreationAttributes<UnitLocationModel>> {
    declare id: CreationOptional<string>;
    declare name: string;
    declare unitId: string;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
    declare status: "Active" | "InActive" | "Maintence" | "Full" | "Reserved";
}

UnitLocationModel.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    unitId: {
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
    tableName: 'unitLocationModel',
    sequelize
})

UnitModel.hasMany(UnitLocationModel, { foreignKey: "unitId" });
UnitLocationModel.belongsTo(UnitModel, { foreignKey: "unitId" });
