"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VariantPersistor = void 0;
const __1 = require("..");
const data_1 = require("../../../size/data");
const data_2 = require("../../../color/data");
class VariantPersistor {
    async get() {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.VariantModel.findAll();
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
                const resp = await __1.VariantModel.findOne({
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
    async getByProductId(productId) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.VariantModel.findOne({
                    where: { productId },
                    include: [
                        {
                            model: data_1.SizeModel,
                            as: 'size'
                        },
                        {
                            model: data_2.ColorModel,
                            as: 'color'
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
    async create(body, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const resp = await __1.VariantModel.create({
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
                const resp = await __1.VariantModel.update(body, {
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
    async updateDefault(id, isDefault, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const addressInfo = await __1.VariantModel.update({ price: isDefault ? 1 : 0 }, {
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
                const address = await __1.VariantModel.destroy({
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
exports.VariantPersistor = VariantPersistor;
//# sourceMappingURL=index.js.map