"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WasteManagement = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const persistor_1 = require("../data/persistor");
const connection_1 = require("../../../connection");
class WasteManagement {
    async addressByUserId(id) {
        return new Promise(async (res, rej) => {
            try {
                const address = new persistor_1.WastePersistor().getByUserId(id);
                if (!address) {
                    return rej(new entitys_1.default("Waste not found", http_status_codes_1.StatusCodes.NOT_FOUND));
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
                const addressInfo = new persistor_1.WastePersistor().delete(id);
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
                const addressInfo = new persistor_1.WastePersistor().delete(userId);
                res(addressInfo);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    validatorAddressBody(address) {
    }
}
exports.WasteManagement = WasteManagement;
//# sourceMappingURL=index.js.map