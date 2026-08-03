"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShopPersistor = void 0;
const __1 = require("..");
class ShopPersistor {
    async get() {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.ShopModel.findAll();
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
                const shop = await __1.ShopModel.findOne({
                    where: { id: id }
                });
                if (shop)
                    res(shop);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async create(shopInfo, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const shop = await __1.ShopModel.create({
                    ...shopInfo,
                    createdAt: new Date()
                }, { transaction: transaction });
                if (shop)
                    res(shop);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async update(id, shop, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const shopInfo = await __1.ShopModel.update(shop, {
                    where: { id: id },
                    transaction: transaction
                });
                if (shopInfo[0] > 0)
                    res(id);
            }
            catch (err) {
                rej(err);
            }
        });
    }
}
exports.ShopPersistor = ShopPersistor;
//# sourceMappingURL=index.js.map