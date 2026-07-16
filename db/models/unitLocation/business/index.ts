import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { UnitLocationPersistor } from "../data/persistor";
import { UnitLocation } from "../entity";
import { sequelize } from "../../../connection";
import { Transaction } from "sequelize";
import { AddressManagement } from "../../address/business";


export class UnitLocationManagement {

    async locationById(id: string): Promise<UnitLocation> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new UnitLocationPersistor().getById(id);
                if (!resp) {
                    return rej(new ApiError("Unit Location not found", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async locationByUnitId(unitId: string): Promise<UnitLocation> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new UnitLocationPersistor().getByUnitId(unitId);
                if (!resp) {
                    return rej(new ApiError("Unit Location not found", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(body: UnitLocation, transaction?: Transaction): Promise<UnitLocation> {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorLocationBody(body);
                if (err?.length) {
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const resp = await new UnitLocationPersistor().create(body, transaction);
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async updateLocation(id: string, body: UnitLocation): Promise<string> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const resp = await new UnitLocationPersistor().update(id, body, transaction);
                await transaction.commit();
                res(resp);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    async deleteLocation(id: string): Promise<number> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new UnitLocationPersistor().delete(id);
                if (resp === 0) {
                    return rej(new ApiError("UnitLocation not found", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    validatorLocationBody(body: UnitLocation) {
        const missingAttributes = []
        if (!body.name) {
            missingAttributes.push("unit name")
        }
        if (!body.unitId) {
            missingAttributes.push("unitId")
        }
        if (!body.status) {
            missingAttributes.push("status")
        }
        return missingAttributes
    }
}
