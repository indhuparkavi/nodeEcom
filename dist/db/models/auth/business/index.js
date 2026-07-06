"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthManagement = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const persistor_1 = require("../data/persistor");
const connection_1 = require("../../../connection");
const business_1 = require("../../user/business");
const services_1 = require("../../role/services");
const business_2 = require("../../profile/business");
const emailService_1 = require("../../../../services/emailService");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const saltRound = 10;
class AuthManagement {
    async signUp(payload, roleName) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const err = this.validatorAuthBody(payload);
                if (err?.length) {
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const role = await new services_1.RoleManangement().roleByName(roleName, transaction);
                if (role.id && payload.password) {
                    const hasedPassword = await bcrypt_1.default.hash(payload.password, saltRound);
                    const userInfo = await new business_1.UserManagement().create({ role }, transaction);
                    if (userInfo?.id) {
                        await new persistor_1.AuthPersistor().create({
                            userId: userInfo.id,
                            contact: payload.contact,
                            email: payload.email,
                            password: hasedPassword,
                        }, transaction);
                        await new business_2.ProfileManagement().createProfile({
                            contact: payload.contact,
                            email: payload.email,
                            user: { id: userInfo.id, role: role }
                        }, transaction);
                        await transaction.commit();
                        // Send sign-up notification email
                        const emailService = new emailService_1.EmailService();
                        if (payload.email) {
                            await emailService.sendSignUpNotification(payload.email);
                        }
                        res("Created successfully");
                    }
                }
                return rej(new entitys_1.default(`Something went wrong`, http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR));
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    async login(payload) {
        return new Promise(async (res, rej) => {
            const t = await connection_1.sequelize.transaction();
            try {
                const err = this.validatorAuthBody(payload);
                if (err?.length) {
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const isUserExist = await new persistor_1.AuthPersistor().getByEmailContact(payload?.contact ?? payload.email);
                if (isUserExist.id && payload.password && isUserExist.password) {
                    const isMatch = await bcrypt_1.default.compareSync(payload.password, isUserExist.password);
                    if (isMatch) {
                        const getUserInfo = await new business_1.UserManagement().user(isUserExist.userId, isUserExist);
                        res(this.generateToken(getUserInfo));
                    }
                    return rej(new entitys_1.default(`Ivalid password`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                return rej(new entitys_1.default(`User not found`, http_status_codes_1.StatusCodes.NOT_FOUND));
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async create(payload, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const response = await new persistor_1.AuthPersistor().create(payload, transaction);
                res(response);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async resetPassword(payload, user, transaction) {
        return new Promise(async (res, rej) => {
            try {
                if (user.id) {
                    const response = await new persistor_1.AuthPersistor().getByUserId(user.id);
                    if (!response.id) {
                        return rej(new entitys_1.default(`User not found`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                    }
                    if (response.password) {
                        const isMatch = await bcrypt_1.default.compareSync(payload.currentPassword, response.password);
                        if (isMatch) {
                            const hasedPassword = await bcrypt_1.default.hash(payload.newPassword, saltRound);
                            await new persistor_1.AuthPersistor().updatePassword(response.id, hasedPassword, transaction);
                        }
                    }
                    return rej(new entitys_1.default(`Invaild current password`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async updateContactEmail(payload, userId, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const response = await new persistor_1.AuthPersistor().updateContactEmail(userId, payload.contact, payload.email, transaction);
                return res(response);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    generateToken(userInfo) {
        return new Promise(async (res, rej) => {
            try {
                const token = jsonwebtoken_1.default.sign({ id: userInfo.id, role: userInfo.role }, "secret_key", { expiresIn: "2h" });
                res(token);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    validatorAuthBody(body) {
        const missingAttributes = [];
        if (!body.contact && !body.email) {
            missingAttributes.push("contact/email");
        }
        if (!body.password) {
            missingAttributes.push(body.password);
        }
        return missingAttributes;
    }
}
exports.AuthManagement = AuthManagement;
//# sourceMappingURL=index.js.map