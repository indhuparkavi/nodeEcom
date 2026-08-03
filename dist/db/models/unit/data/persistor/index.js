"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitPersistor = void 0;
const __1 = require("..");
class UnitPersistor {
    async get() {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.UnitModel.findAll();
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
                const resp = await __1.UnitModel.findOne({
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
    async getByWarehouseId(warehouseId) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.UnitModel.findAll({
                    where: { warehouseId }
                });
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
                const resp = await __1.UnitModel.create({
                    ...body,
                    createdAt: new Date()
                }, transaction ? { transaction } : {});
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
                const resp = await __1.UnitModel.update(body, {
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
exports.UnitPersistor = UnitPersistor;
//# sourceMappingURL=index.js.map