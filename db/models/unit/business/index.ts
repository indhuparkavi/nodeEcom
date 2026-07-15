import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { UnitPersistor } from "../data/persistor";
import { Unit } from "../entity";
import { Transaction } from "sequelize";
import { sequelize } from "../../../connection";


export class UnitManagement {

    async getAll(): Promise<Unit[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = new UnitPersistor().get();
                if (!resp) {
                    return rej(new ApiError("Data not found", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getById(id: string): Promise<Unit> {
        return new Promise(async (res, rej) => {
            try {
                const resp = new UnitPersistor().getById(id);
                if (!resp) {
                    return rej(new ApiError("Invaild ID", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getByWarehouseId(id: string): Promise<Unit[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = new UnitPersistor().getByWarehouseId(id);
                if (!resp) {
                    return rej(new ApiError("Invaild ID", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async createUnit(body: Unit, transaction?: Transaction): Promise<Unit> {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorBody(body);
                if (err?.length) {
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const resp = await new UnitPersistor().create(body, transaction);
                res(resp);
            } catch (err) {
                rej(err);
            }
        })
    }

    async updateUnit(id: string, body: Unit, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            // const transaction = await sequelize.transaction();
            try {
                const resp = await new UnitPersistor().update(id, body, transaction);
                // await transaction.commit();
                res(resp);
            } catch (err) {
                // await transaction.rollback();
                rej(err)
            }
        })
    }

    validatorBody(body: Unit) {
        const missingAttributes = []
        if (!body.name) {
            missingAttributes.push("name")
        }
        if (!body.storageType || body.storageType.length === 0) {
            missingAttributes.push("storageType")
        }
        if (!body.warehouseId) {
            missingAttributes.push("warehouseId")
        }
        if (!body.status) {
            missingAttributes.push("status")
        }
        return missingAttributes
    }
}

