"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WastePersistor = void 0;
const __1 = require("..");
class WastePersistor {
    async get() {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.WasteModel.findAll();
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
                const resp = await __1.WasteModel.findOne({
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
    async create(body) {
        return new Promise(async (res, rej) => {
            try {
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async update(id, body, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.WasteModel.update(body, {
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
exports.WastePersistor = WastePersistor;
//# sourceMappingURL=index.js.map