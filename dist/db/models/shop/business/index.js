"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShopManagement = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const persistor_1 = require("../data/persistor");
const connection_1 = require("../../../connection");
const business_1 = require("../../location/business");
class ShopManagement {
    async shopById(id) {
        return new Promise(async (res, rej) => {
            try {
                const shop = await new persistor_1.ShopPersistor().getById(id);
                if (!shop) {
                    return rej(new entitys_1.default("Shop not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(shop);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async createShop(shop) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const err = this.validatorShopBody(shop);
                if (err?.length) {
                    await transaction.rollback();
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                let locationId = shop.locationId;
                if (shop.location) {
                    const locationManagement = new business_1.LocationManagement();
                    const createdLocation = await locationManagement.create(shop.location, transaction);
                    locationId = createdLocation.id;
                }
                if (!locationId) {
                    await transaction.rollback();
                    return rej(new entitys_1.default('locationId is required', http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const shopPayload = {
                    ...shop,
                    locationId,
                };
                delete shopPayload.location;
                const shopInfo = await new persistor_1.ShopPersistor().create(shopPayload, transaction);
                await transaction.commit();
                res(shopInfo);
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    async updateShop(id, shop, userId) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const shopInfo = await new persistor_1.ShopPersistor().update(id, shop, transaction);
                await transaction.commit();
                res(shopInfo);
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    validatorShopBody(shop) {
        const missingAttributes = [];
        if (!shop.name) {
            missingAttributes.push("name");
        }
        if (!shop.locationId && !shop.location) {
            missingAttributes.push("locationId");
        }
        if (!shop.contactNo) {
            missingAttributes.push("contactNo");
        }
        if (!shop.status) {
            missingAttributes.push("status");
        }
        return missingAttributes;
    }
}
exports.ShopManagement = ShopManagement;
//# sourceMappingURL=index.js.map