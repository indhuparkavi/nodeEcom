"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthPersistor = void 0;
const sequelize_1 = require("sequelize");
const __1 = require("..");
const entitys_1 = __importDefault(require("../../../common/entitys"));
const http_status_codes_1 = require("http-status-codes");
class AuthPersistor {
    async getByEmailContact(contact, email) {
        return new Promise(async (res, rej) => {
            try {
                const orConditions = [];
                if (contact)
                    orConditions.push({ contact });
                if (email)
                    orConditions.push({ email });
                const auth = await __1.AuthModel.findOne({
                    where: {
                        [sequelize_1.Op.or]: orConditions
                    }
                });
                console.log("2.5", auth);
                if (auth)
                    res(auth);
                else
                    rej(new entitys_1.default(`User not Found`, http_status_codes_1.StatusCodes.NOT_FOUND));
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async getByUserId(userId) {
        return new Promise(async (res, rej) => {
            try {
                const auth = await __1.AuthModel.findOne({
                    where: { userId: userId }
                });
                if (auth)
                    res(auth);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async create(payload, transaction) {
        return new Promise(async (res, rej) => {
            try {
                console.log('AuthModel.create');
                const response = await __1.AuthModel.create({
                    ...payload,
                    createdAt: new Date()
                }, transaction ? { transaction } : {});
                res(true);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async updatePassword(id, password, transaction) {
        return new Promise(async (res, rej) => {
            try {
                await __1.AuthModel.update({ password }, {
                    where: { id: id },
                    transaction: transaction,
                });
                res(true);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async updateContactEmail(userId, contact, email, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const response = await __1.AuthModel.update({ contact, email }, {
                    where: { userId },
                    transaction: transaction,
                });
                console.log(response, 'response');
                res(true);
            }
            catch (err) {
                rej(err);
            }
        });
    }
}
exports.AuthPersistor = AuthPersistor;
//# sourceMappingURL=index.js.map