"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarehouseManagement = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const persistor_1 = require("../data/persistor");
const connection_1 = require("../../../connection");
const business_1 = require("../../location/business");
class WarehouseManagement {
    async warehouses() {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new persistor_1.WarehousePersistor().get();
                if (!resp) {
                    return rej(new entitys_1.default("No data found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async warehouseById(id) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new persistor_1.WarehousePersistor().getById(id);
                if (!resp) {
                    return rej(new entitys_1.default("Invaild id", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async createWarehouse(body) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const err = this.validatorBody(body);
                if (err?.length) {
                    await transaction.rollback();
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const locationManagement = new business_1.LocationManagement();
                let locationId = body.locationId;
                if (body.location) {
                    const createdLocation = await locationManagement.create(body.location, transaction);
                    locationId = createdLocation.id;
                }
                if (!locationId) {
                    await transaction.rollback();
                    return rej(new entitys_1.default(`Location is required`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const payload = {
                    ...body,
                    locationId,
                };
                delete payload.location;
                const resp = await new persistor_1.WarehousePersistor().create(payload, transaction);
                await transaction.commit();
                res(resp);
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    async updateWarehouse(id, body, userId) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const resp = await new persistor_1.WarehousePersistor().update(id, body, transaction);
                await transaction.commit();
                res(resp);
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    validatorBody(body) {
        const missingAttributes = [];
        if (!body.name) {
            missingAttributes.push("name");
        }
        if (!body.status) {
            missingAttributes.push("status");
        }
        if (body.storageCapacity === undefined || body.storageCapacity === null) {
            missingAttributes.push("storageCapacity");
        }
        if (body.storageAvailable === undefined || body.storageAvailable === null) {
            missingAttributes.push("storageAvailable");
        }
        if (body.storageOccupied === undefined || body.storageOccupied === null) {
            missingAttributes.push("storageOccupied");
        }
        return missingAttributes;
    }
}
exports.WarehouseManagement = WarehouseManagement;
//# sourceMappingURL=index.js.map