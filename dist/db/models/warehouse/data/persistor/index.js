"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarehousePersistor = void 0;
const __1 = require("..");
class WarehousePersistor {
    async get() {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.WarehouseModel.findAll();
                res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async getById(id) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.WarehouseModel.findOne({
                    where: { id: id }
                });
                if (resp)
                    res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async create(body, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.WarehouseModel.create({
                    ...body,
                    createdAt: new Date()
                }, { transaction: transaction });
                if (resp)
                    res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async update(id, body, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.WarehouseModel.update(body, {
                    where: { id: id },
                    transaction: transaction
                });
                if (resp[0] > 0)
                    res(id);
            }
            catch (err) {
                rej(err);
            }
        });
    }
}
exports.WarehousePersistor = WarehousePersistor;
//# sourceMappingURL=index.js.map