"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VariantManagement = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const persistor_1 = require("../data/persistor");
const connection_1 = require("../../../connection");
class VariantManagement {
    async variantById(id) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new persistor_1.VariantPersistor().getById(id);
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
    async variantByProductId(productId) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new persistor_1.VariantPersistor().getByProductId(productId);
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
    async createVariant(body, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorBody(body);
                if (err?.length) {
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const resp = await new persistor_1.VariantPersistor().create(body, transaction);
                res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async updateVariant(id, body) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const resp = await new persistor_1.VariantPersistor().update(id, body, transaction);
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
        if (body.price === undefined || body.price === null) {
            missingAttributes.push("price");
        }
        if (!body.productId) {
            missingAttributes.push("productId");
        }
        return missingAttributes;
    }
}
exports.VariantManagement = VariantManagement;
//# sourceMappingURL=index.js.map