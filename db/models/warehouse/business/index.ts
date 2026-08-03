import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { WarehousePersistor } from "../data/persistor";
import { Warehouse } from "../entity";
import { sequelize } from "../../../connection";
import { LocationManagement } from "../../location/business";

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
                const locationManagement = new LocationManagement();
                let locationId: string | undefined = (body as any).locationId;
                if ((body as any).location) {
                    const createdLocation = await locationManagement.create((body as any).location, transaction);
                    locationId = createdLocation.id;
                }
                if (!locationId) {
                    await transaction.rollback();
                    return rej(new ApiError(`Location is required`, StatusCodes.BAD_REQUEST));
                }
                const payload = {
                    ...body,
                    locationId,
                } as any;
                delete payload.location;
                const resp = await new WarehousePersistor().create(payload, transaction);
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
        if (!body.status) {
            missingAttributes.push("status")
        }
        if (body.storageCapacity === undefined || body.storageCapacity === null) {
            missingAttributes.push("storageCapacity")
        }
        if (body.storageAvailable === undefined || body.storageAvailable === null) {
            missingAttributes.push("storageAvailable")
        }
        if (body.storageOccupied === undefined || body.storageOccupied === null) {
            missingAttributes.push("storageOccupied")
        }
        return missingAttributes
    }
}

