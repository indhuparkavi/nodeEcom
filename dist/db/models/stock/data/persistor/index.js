"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockPersistor = void 0;
const __1 = require("..");
const data_1 = __importDefault(require("../../../product/data"));
class StockPersistor {
    async get() {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.StockModel.findAll();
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
                const resp = await __1.StockModel.findOne({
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
    async getByLocationId(locationId) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.StockModel.findOne({
                    where: { locationId },
                    include: [
                        {
                            model: data_1.default,
                            as: 'product'
                        }
                    ]
                });
                if (resp)
                    res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async getByProductId(productId) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.StockModel.findOne({
                    where: { productId }
                });
                if (resp)
                    res(resp);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async getByProductAndLocation(productId, locationId) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.StockModel.findOne({
                    where: { productId, locationId }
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
                const resp = await __1.StockModel.create({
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
                const resp = await __1.StockModel.update(body, {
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
exports.StockPersistor = StockPersistor;
//# sourceMappingURL=index.js.map