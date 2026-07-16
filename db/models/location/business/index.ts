import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { LocationPersistor } from "../data/persistor";
import { Location } from "../entity";
import { sequelize } from "../../../connection";
import { Transaction } from "sequelize";
import { AddressManagement } from "../../address/business";


export class LocationManagement {

    async locations(): Promise<Location[]> {
        return new Promise(async (res, rej) => {
            try {
                const locations = await new LocationPersistor().get();
                if (!locations || locations.length === 0) {
                    return rej(new ApiError("Locations not found", StatusCodes.NOT_FOUND))
                }
                res(locations);
            } catch (err) {
                rej(err)
            }
        })
    }

    async locationById(id: string): Promise<Location> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new LocationPersistor().getById(id);
                if (!resp) {
                    return rej(new ApiError("Location not found", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(body: Location, transaction?: Transaction): Promise<Location> {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorLocationBody(body);
                if (err?.length) {
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const address = await new AddressManagement().createAddress(body.address, transaction);
                if (!address.id) {
                    return rej(new ApiError(`Internal server error`, StatusCodes.INTERNAL_SERVER_ERROR));
                }
                const transformedPayload = {
                    ...body,
                    address,
                }
                const resp = await new LocationPersistor().create(transformedPayload, transaction);
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async updateLocation(id: string, body: Location): Promise<string> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const resp = await new LocationPersistor().update(id, body, transaction);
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
                const resp = await new LocationPersistor().delete(id);
                if (resp === 0) {
                    return rej(new ApiError("Location not found", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    validatorLocationBody(body: Location) {
        const missingAttributes = []
        if (!body.name) {
            missingAttributes.push("name")
        }
        if (!body.locationType) {
            missingAttributes.push("locationType")
        }
        if (!body.address) {
            missingAttributes.push("address")
        }
        if (body.locationType && !['UNIT', 'SHOP'].includes(body.locationType)) {
            missingAttributes.push("locationType must be UNIT or SHOP")
        }
        return missingAttributes
    }
}
