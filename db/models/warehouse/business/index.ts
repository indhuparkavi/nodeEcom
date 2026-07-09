import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { WarehousePersistor } from "../data/persistor";
import { Warehouse } from "../entity";
import { sequelize } from "../../../connection";
import { LocationManagement } from "../../location/business";
import { Location } from "../../location/entity";

export class WarehouseManagement {

    async warehouses(): Promise<Warehouse[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new WarehousePersistor().get();
                if (!resp) {
                    return rej(new ApiError("No data found", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async warehouseById(id: string): Promise<Warehouse> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new WarehousePersistor().getById(id);
                if (!resp) {
                    return rej(new ApiError("Invaild id", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async createWarehouse(body: Warehouse): Promise<Warehouse> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const err = this.validatorBody(body);
                if (err?.length) {
                    await transaction.rollback();
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }

                try {
                    // const locationManagement = new LocationManagement();
                    // const createdLocation = await locationManagement.createLocationWithTransaction(location, transaction);
                    // body.location.id = createdLocation.id!;
                } catch (err: any) {
                    await transaction.rollback();
                    return rej(err);
                }

                const resp = await new WarehousePersistor().create(body, transaction);
                await transaction.commit();
                res(resp);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    async updateWarehouse(id: string, body: Warehouse, userId: string): Promise<string> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const resp = await new WarehousePersistor().update(id, body, transaction);
                await transaction.commit();
                res(resp);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }


    validatorBody(body: Warehouse) {
        const missingAttributes = []
        if (!body.name) {
            missingAttributes.push("name")
        }
        if (!body.location.id) {
            missingAttributes.push("locationId")
        }
        if (!body.status) {
            missingAttributes.push("status")
        }
        if (body.storageCapacity === undefined || body.storageCapacity === null) {
            missingAttributes.push("storageCapacity")
        }
        if (body.storageAvailable === undefined || body.storageAvailable === null) {
            missingAttributes.push("storageAvailable")
        }
        return missingAttributes
    }
}

