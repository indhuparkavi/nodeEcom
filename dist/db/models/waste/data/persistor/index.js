"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WastePersistor = void 0;
const __1 = require("..");
class WastePersistor {
    async get() {
        return new Promise(async (res, rej) => {
            try {
                const addresses = await __1.WasteModel.findAll();
                res(addresses);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async getById(id) {
        return new Promise(async (res, rej) => {
            try {
                const address = await __1.WasteModel.findOne({
                    where: { id: id }
                });
                if (address)
                    res(address);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async getByUserId(userId) {
        return new Promise(async (res, rej) => {
            try {
                const address = await __1.WasteModel.findAll({
                    where: { userId: userId }
                });
                res(address);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async getByDefaultAddress(userId) {
        return new Promise(async (res, rej) => {
            try {
                const address = await __1.WasteModel.findOne({
                    where: { userId: userId, default: true }
                });
                if (address)
                    res(address);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async create(addressInfo) {
        return new Promise(async (res, rej) => {
            try {
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async update(id, address, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const addressInfo = await __1.WasteModel.update(address, {
                    where: { id: id },
                    transaction: transaction
                });
                if (addressInfo[0] > 0)
                    res(id);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async updateDefault(id, isDefault, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const addressInfo = await __1.WasteModel.update({ default: isDefault }, {
                    where: { id: id },
                    transaction: transaction
                });
                if (addressInfo[0] > 0)
                    res(id);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async delete(id, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const address = await __1.WasteModel.destroy({
                    where: { id: id },
                    transaction: transaction
                });
                res(address);
            }
            catch (err) {
                rej(err);
            }
        });
    }
}
exports.WastePersistor = WastePersistor;
//# sourceMappingURL=index.js.map