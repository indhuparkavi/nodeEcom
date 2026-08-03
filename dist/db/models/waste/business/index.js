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
    async getWasteById(id) {
        return new Promise(async (res, rej) => {
            try {
                const resp = new persistor_1.WastePersistor().getById(id);
                if (!resp) {
                    return rej(new entitys_1.default("Invalid ID", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async createWaste(body) {
        return new Promise(async (res, rej) => {
            try {
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async updateWaste(id, body, userId) {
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
    validatorWasteBody(body) {
    }
}
exports.WasteManagement = WasteManagement;
//# sourceMappingURL=index.js.map