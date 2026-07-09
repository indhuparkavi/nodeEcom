"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressManagement = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const persistor_1 = require("../data/persistor");
const connection_1 = require("../../../connection");
class AddressManagement {
    async addressByUserId(id) {
        return new Promise(async (res, rej) => {
            try {
                const address = new persistor_1.AddressPersistor().getByUserId(id);
                if (!address) {
                    return rej(new entitys_1.default("Address not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(address);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async createAddress(address) {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorAddressBody(address);
                if (err?.length) {
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const addressInfo = await new persistor_1.AddressPersistor().create(address);
                res(addressInfo);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async updateAddress(id, address, userId) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const addressInfo = await new persistor_1.AddressPersistor().update(id, address, transaction);
                await transaction.commit();
                res(addressInfo);
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    async deleteAddress(id) {
        return new Promise(async (res, rej) => {
            try {
                const addressInfo = new persistor_1.AddressPersistor().delete(id);
                res(addressInfo);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async deleteAddressByUser(userId, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const addressInfo = new persistor_1.AddressPersistor().delete(userId);
                res(addressInfo);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    validatorAddressBody(address) {
        const missingAttributes = [];
        if (address.quantityTotal === undefined || address.quantityTotal === null) {
            missingAttributes.push("quantityTotal");
        }
        if (address.quantityAvailable === undefined || address.quantityAvailable === null) {
            missingAttributes.push("quantityAvailable");
        }
        if (!address.productId) {
            missingAttributes.push("productId");
        }
        if (!address.unitId) {
            missingAttributes.push("unitId");
        }
        if (!address.status) {
            missingAttributes.push("status");
        }
        return missingAttributes;
    }
}
exports.AddressManagement = AddressManagement;
//# sourceMappingURL=index.js.map