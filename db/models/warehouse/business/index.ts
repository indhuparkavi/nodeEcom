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
        const resp = await new WarehousePersistor().getById(id);
        if (!resp) {
            throw new ApiError("Invaild id", StatusCodes.NOT_FOUND);
        }
        return resp;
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
                let locationId = body.locationId ?? body.location?.id;
                if (!locationId && body.location) {
                    const createdLocation = await locationManagement.create(body.location, transaction);
                    locationId = createdLocation.id;
                }
                if (!locationId) {
                    await transaction.rollback();
                    return rej(new ApiError(`Location is required`, StatusCodes.BAD_REQUEST));
                }
                const payload: Warehouse & { locationId: string } = {
                    name: body.name,
                    locationId,
                    status: body.status,
                    storageCapacity: body.storageCapacity,
                    storageAvailable: body.storageAvailable,
                    storageOccupied: body.storageOccupied,
                    supervisorId: body.supervisorId !== undefined
                        ? body.supervisorId
                        : body.supervisor?.id,
                    ...(body.contactNo ? { contactNo: body.contactNo } : {}),
                };
                const persistor = new WarehousePersistor();
                const created = await persistor.create(payload, transaction);
                if (!created.id) {
                    throw new ApiError("Could not retrieve created warehouse.", StatusCodes.INTERNAL_SERVER_ERROR);
                }
                const resp = await persistor.getById(created.id, transaction);
                if (!resp) {
                    throw new ApiError("Could not retrieve created warehouse.", StatusCodes.INTERNAL_SERVER_ERROR);
                }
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
