"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserPersistor = void 0;
const user_1 = __importDefault(require("../user"));
const role_1 = __importDefault(require("../../../role/data/role"));
const data_1 = __importDefault(require("../../../profile/data"));
class UserPersistor {
    // async get(): Promise<User[]> {
    //     return new Promise(async (res, rej) => {
    //         try {
    //             const users = await UserModel.findAll();
    //             res(users);
    //         } catch (err) {
    //             rej(err)
    //         }
    //     })
    // }
    async getById(id) {
        return new Promise(async (res, rej) => {
            try {
                const user = await user_1.default.findOne({
                    where: { id },
                    include: [
                        {
                            model: role_1.default,
                            as: 'role',
                            attributes: ['id', 'name']
                        },
                        {
                            model: data_1.default,
                            as: 'profile',
                        },
                    ]
                });
                if (user) {
                    res({
                        id: user.id,
                        role: {
                            id: user.role.id,
                            name: user.role.name,
                        }
                    });
                }
                else
                    res(null);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async create(data, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const user = await user_1.default.create({
                    ...data,
                    createdAt: new Date(),
                    roleId: data?.role?.id,
                    active: true,
                }, transaction ? { transaction } : {});
                if (user)
                    res(user);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async update(id, data) {
        return new Promise(async (res, rej) => {
            try {
                const payload = {
                    ...data,
                    roleId: data?.role?.id,
                };
                const user = await user_1.default.update(payload, {
                    where: { id: id }
                });
                if (user)
                    res(data);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async delete(id) {
        return new Promise(async (res, rej) => {
            try {
                const user = await user_1.default.update({ active: false }, {
                    where: { id: id }
                });
            }
            catch (err) {
                rej(err);
            }
        });
    }
}
exports.UserPersistor = UserPersistor;
//# sourceMappingURL=index.js.map