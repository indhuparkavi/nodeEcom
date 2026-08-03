"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserManagement = exports.saltRound = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const business_1 = require("../../profile/business");
const persistor_1 = require("../data/persistor");
const bcrypt_1 = __importDefault(require("bcrypt"));
const connection_1 = require("../../../connection");
const business_2 = require("../../auth/business");
const permissions_1 = require("../../../../permissions");
exports.saltRound = 10;
class UserManagement {
    // async users(requestedBy: User): Promise<User[]> {
    //     return new Promise(async (res, rej) => {
    //         try {
    //             if (!this.hasAccess(requestedBy.role)) {
    //                 throw new ApiError(`Forbidden`, StatusCodes.FORBIDDEN);
    //             }
    //             const users = await new UserPersistor().get();
    //             if (!users) {
    //                 return rej(new ApiError('User not found', StatusCodes.NOT_FOUND))
    //             }
    //             res(users)
    //         } catch (err) {
    //             rej(err)
    //         }
    //     })
    // }
    async user(id) {
        return new Promise(async (res, rej) => {
            try {
                const user = await new persistor_1.UserPersistor().getById(id);
                if (!user) {
                    return rej(new entitys_1.default('User not found', http_status_codes_1.StatusCodes.NOT_FOUND));
                }
            }
            catch (err) {
                rej(err);
            }
        });
    }
    // User creation via dashboard 
    async createUser(payload) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const err = this.validatorUserBody(payload);
                if (err?.length) {
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const generatePassword = Math.random().toString(); //TODO: Email generator 
                const hasedPassword = await bcrypt_1.default.hash(generatePassword, exports.saltRound);
                const userInfo = await new persistor_1.UserPersistor().create(payload, transaction);
                if (userInfo?.id) {
                    await new business_2.AuthManagement().create({
                        userId: userInfo.id,
                        contact: payload.contact,
                        email: payload.email,
                        password: hasedPassword,
                    }, transaction);
                    await new business_1.ProfileManagement().createProfile({
                        contact: payload.contact,
                        email: payload.email,
                    }, transaction);
                    await transaction.commit();
                }
            }
            catch (err) {
                rej(err);
            }
        });
    }
    // General creation
    async create(payload, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const transform = {
                    ...payload,
                    profileId: payload.profile?.id
                };
                const userInfo = await new persistor_1.UserPersistor().create(transform, transaction);
                return res(userInfo);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async deleteUser(id) {
        return new Promise(async (res, rej) => {
            try {
                await new persistor_1.UserPersistor().delete(id);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    validatorUserBody(data) {
        const missingAttributes = [];
        if (!data.role?.id) {
            missingAttributes.push("Role ID");
        }
        if (!data.contact) {
            missingAttributes.push("Contact");
        }
        if (!data.email) {
            missingAttributes.push("Email");
        }
        return missingAttributes;
    }
    hasAccess(role) {
        return role?.name == permissions_1.Role.admin;
    }
    isUserPermitted(user, loginUser) {
        if (this.hasAccess(loginUser.role)) {
            return true;
        }
        return user.id == loginUser.id;
    }
}
exports.UserManagement = UserManagement;
//# sourceMappingURL=index.js.map