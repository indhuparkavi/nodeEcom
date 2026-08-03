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
const business_1 = require("../../userAddress/business");
class AddressManagement {
    async address(id) {
        return new Promise(async (res, rej) => {
            try {
                const address = await new persistor_1.AddressPersistor().getById(id);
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
    async addressByUserId(userId) {
        return new Promise(async (res, rej) => {
            try {
                const addresses = await new business_1.UserAddressManagement().getByUserId(userId);
                if (addresses.length == 0) {
                    return rej(new entitys_1.default("Address not found for given user", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(addresses);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async defaultAddressByUserId(userId) {
        return new Promise(async (res, rej) => {
            try {
                const defaultAddress = await new business_1.UserAddressManagement().getUserDefaultAddress(userId);
                res(defaultAddress);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async createAddressCustomer(address) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                if (!address.userId) {
                    return rej(new entitys_1.default(`Bad Request, missing user id`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const err = this.validatorAddressBody(address);
                if (err?.length) {
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const addressInfo = await new persistor_1.AddressPersistor().create(address, transaction);
                if (address.userId && addressInfo.id) {
                    const userAddressManagement = new business_1.UserAddressManagement();
                    await userAddressManagement.create(address.userId, addressInfo.id, {
                        isDefault: address.isDefault,
                    }, transaction);
                }
                else {
                    return rej(new entitys_1.default(`Bad Request, missing address id`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                await transaction.commit();
                res(addressInfo);
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    async createAddress(address, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorAddressBody(address);
                if (err?.length) {
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const addressInfo = await new persistor_1.AddressPersistor().create(address, transaction);
                res(addressInfo);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async updateAddress(id, address) {
        return new Promise(async (res, rej) => {
            try {
                const addressInfo = await new persistor_1.AddressPersistor().update(id, address);
                res(addressInfo);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async updateCustomerDefaultAddress(userId, addressId) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const userAddress = await new business_1.UserAddressManagement().getUserDefaultAddress(userId);
                if (userAddress?.address?.id == addressId) {
                    return rej(new entitys_1.default(`Bad Request, already set as default`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const addressInfo = await new business_1.UserAddressManagement().updateDefaultAddress(userId, addressId, transaction);
                await transaction.commit();
                res(addressInfo);
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    async deleteAddress(userId, id) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const addressInfo = await new persistor_1.AddressPersistor().delete(id, transaction);
                await new business_1.UserAddressManagement().delete(userId, id, transaction);
                await transaction.commit();
                res(addressInfo);
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    validatorAddressBody(address) {
        const missingAttributes = [];
        if (!address.addressType) {
            missingAttributes.push("addressType");
        }
        if (!address.street) {
            missingAttributes.push("street");
        }
        if (!address.city) {
            missingAttributes.push("city");
        }
        if (!address.state) {
            missingAttributes.push("state");
        }
        if (!address.country) {
            missingAttributes.push("country");
        }
        if (!address.zip) {
            missingAttributes.push("zip");
        }
        return missingAttributes;
    }
}
exports.AddressManagement = AddressManagement;
//# sourceMappingURL=index.js.map