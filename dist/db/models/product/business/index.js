"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductManagement = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const persistor_1 = require("../data/persistor");
const services_1 = require("../../subCategory/services");
const connection_1 = require("../../../connection");
const business_1 = require("../../variant/business");
const business_2 = require("../../stock/business");
class ProductManagement {
    async products() {
        return new Promise(async (res, rej) => {
            try {
                const response = await new persistor_1.ProductPersistor().get();
                res(response);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async productById(id) {
        return new Promise(async (res, rej) => {
            try {
                const product = await new persistor_1.ProductPersistor().getById(id);
                const stock = await new business_2.StockManagement().stockByProductId(id).catch(() => null);
                const variant = await new business_1.VariantManagement().variantByProductId(id).catch(() => null);
                const response = {
                    ...product,
                    stock,
                    variant,
                };
                res(response);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async productsBySubCategoryId(subCategoryId) {
        return new Promise(async (res, rej) => {
            try {
                const subCategory = await new services_1.SubCategoryManagement().getById(subCategoryId);
                if (!subCategory) {
                    return rej(new entitys_1.default('Subcategory not found', http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                const response = await new persistor_1.ProductPersistor().getBySubCategroyId(subCategoryId);
                res(response);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async productsByLoctionId(subCategoryId) {
        return new Promise(async (res, rej) => {
            try {
                const subCategory = await new services_1.SubCategoryManagement().getById(subCategoryId);
                if (!subCategory) {
                    return rej(new entitys_1.default('Subcategory not found', http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                const response = await new persistor_1.ProductPersistor().getBySubCategroyId(subCategoryId);
                res(response);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async createProduct(payload) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const err = this.validatorBody(payload);
                if (err?.length) {
                    await transaction.rollback();
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const productPersistor = new persistor_1.ProductPersistor();
                const response = await productPersistor.create(payload, transaction);
                if (payload.stock) {
                    const stockPayload = {
                        ...payload.stock,
                        productId: response.id,
                    };
                    const stockResponse = await new business_2.StockManagement().createStock(stockPayload, transaction);
                    if (payload.variant) {
                        const variantPayload = {
                            ...payload.variant,
                            productId: response.id,
                            stockId: stockResponse.id
                        };
                        await new business_1.VariantManagement().createVariant(variantPayload, transaction);
                    }
                }
                await transaction.commit();
                res(response);
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    async updateProduct(id, payload) {
        return new Promise(async (res, rej) => {
            try {
                const response = await new persistor_1.ProductPersistor().update(id, payload);
                res(response);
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
        if (!body.description) {
            missingAttributes.push("description");
        }
        if (!body.subCategory?.id) {
            missingAttributes.push("subCategory id");
        }
        return missingAttributes;
    }
}
exports.ProductManagement = ProductManagement;
//# sourceMappingURL=index.js.map