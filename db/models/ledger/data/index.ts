import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, UUIDV4 } from "sequelize";
import { sequelize } from '../../../connection';

export class LedgerModel extends Model<InferAttributes<LedgerModel>, InferCreationAttributes<LedgerModel>> {
    declare id: CreationOptional<string>;
    declare productId: string;
    declare quantity: number;
    declare price: number;
    declare uom: string;
    declare orderNo?: string;
    declare serialNumber?: string;
    declare expiredDate?: Date;
    declare deliveredDate?: Date;
    declare createdBy?: string;
    declare description?: string;
    declare locationId?: string;
    declare type?: string;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

LedgerModel.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    productId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    quantity: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    uom: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    orderNo: {
        type: DataTypes.STRING,
    },
    serialNumber: {
        type: DataTypes.STRING,
    },
    expiredDate: {
        type: DataTypes.DATE,
    },
    deliveredDate: {
        type: DataTypes.DATE,
    },
    createdBy: {
        type: DataTypes.UUID,
    },
    description: {
        type: DataTypes.TEXT,
    },
    locationId: {
        type: DataTypes.UUID,
        references: {
            model: 'locations',
            key: 'id'
        }
    },
    type: {
        type: DataTypes.STRING,
    },
    createdAt: DataTypes.DATE,
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date()
    }
}, {
    tableName: 'ledgers',
    sequelize
})
