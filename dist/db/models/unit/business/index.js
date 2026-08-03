"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitManagement = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const persistor_1 = require("../data/persistor");
class UnitManagement {
    async getAll() {
        return new Promise(async (res, rej) => {
            try {
                const resp = new persistor_1.UnitPersistor().get();
                if (!resp) {
                    return rej(new entitys_1.default("Data not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async getById(id) {
        return new Promise(async (res, rej) => {
            try {
                const resp = new persistor_1.UnitPersistor().getById(id);
                if (!resp) {
                    return rej(new entitys_1.default("Invaild ID", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async getByWarehouseId(id) {
        return new Promise(async (res, rej) => {
            try {
                const resp = new persistor_1.UnitPersistor().getByWarehouseId(id);
                if (!resp) {
                    return rej(new entitys_1.default("Invaild ID", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async createUnit(body, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorBody(body);
                if (err?.length) {
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const resp = await new persistor_1.UnitPersistor().create(body, transaction);
                res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async updateUnit(id, body, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new persistor_1.UnitPersistor().update(id, body, transaction);
                res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    validatorBody(body) {
        const missingAttributes = [];
        if (!body.name) {
            missingAttributes.push("name");
        }
        if (!body.warehouseId) {
            missingAttributes.push("warehouseId");
        }
        if (!body.status) {
            missingAttributes.push("status");
        }
        return missingAttributes;
    }
}
exports.UnitManagement = UnitManagement;
//# sourceMappingURL=index.js.map