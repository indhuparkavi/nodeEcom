"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerPersistor = void 0;
const __1 = require("..");
class LedgerPersistor {
    async get() {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.LedgerModel.findAll();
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
                const ledger = await __1.LedgerModel.findOne({
                    where: { id: id }
                });
                if (ledger)
                    res(ledger);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async getByUserId(userId) {
        return new Promise(async (res, rej) => {
            try {
                const ledger = await __1.LedgerModel.findAll({
                    where: { createdBy: userId }
                });
                res(ledger);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async create(ledgerInfo, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const ledger = await __1.LedgerModel.create({
                    ...ledgerInfo,
                    createdAt: new Date()
                }, transaction ? { transaction } : {});
                if (ledger)
                    res(ledger);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async update(id, ledger, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const ledgerInfo = await __1.LedgerModel.update(ledger, {
                    where: { id: id },
                    transaction: transaction
                });
                if (ledgerInfo[0] > 0)
                    res(id);
            }
            catch (err) {
                rej(err);
            }
        });
    }
}
exports.LedgerPersistor = LedgerPersistor;
//# sourceMappingURL=index.js.map