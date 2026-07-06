"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileManagement = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const persistor_1 = require("../data/persistor");
const business_1 = require("../../auth/business");
const connection_1 = require("../../../connection");
class ProfileManagement {
    async profileByUserId(userId) {
        return new Promise(async (res, rej) => {
            try {
                const response = await new persistor_1.ProfilePersistor().getByUserId(userId);
                if (!response) {
                    return rej(new entitys_1.default("Profile not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(response);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async createProfile(payload, transaction) {
        return new Promise(async (res, rej) => {
            try {
                if (!payload.user?.id) {
                    return rej(new entitys_1.default(`Bad requiest user id is required`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const response = new persistor_1.ProfilePersistor().create(payload, transaction);
                res(response);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async updateProfile(id, userId, payload) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                console.log('1');
                if (payload.contact || payload.email) {
                    await new business_1.AuthManagement().updateContactEmail({ contact: payload.contact, email: payload.email, userId }, userId, transaction);
                }
                console.log('2');
                const profileInfo = await new persistor_1.ProfilePersistor().update(id, payload, transaction);
                await transaction.commit();
                console.log('3');
                if (profileInfo)
                    return res(profileInfo);
                rej(new entitys_1.default(`Not Found`, http_status_codes_1.StatusCodes.NOT_FOUND));
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
}
exports.ProfileManagement = ProfileManagement;
//# sourceMappingURL=index.js.map