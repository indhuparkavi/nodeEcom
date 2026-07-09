import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, NonAttribute, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';
import { Product } from "../../product/entity";
import { Ledger } from "../../ledger/entity";
import { Employee } from "../../employee/entity";

export class WasteModel extends Model<InferAttributes<WasteModel>, InferCreationAttributes<WasteModel>> {
    declare id: CreationOptional<string>;
    declare wasteType: string;
    declare quantity: number;
    declare cost: number;
    declare productId: string;
    declare ledgerId: string;
    declare locationId: string;
    declare supervisorId: string;
    declare product: NonAttribute<Product>;
    declare ledger: NonAttribute<Ledger>;
    declare location: NonAttribute<Location>;
    declare supervisor: NonAttribute<Employee>
    declare default?: boolean;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

WasteModel.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    wasteType: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    supervisorId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    cost: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    productId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    ledgerId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    locationId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    default: {
        type: DataTypes.BOOLEAN,
    },
    createdAt: DataTypes.DATE,
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    }
}, {
    tableName: 'wastes',
    sequelize
})