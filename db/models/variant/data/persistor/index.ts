import { Transaction } from "sequelize";
import { VariantModel } from "..";
import { Variant } from "../../entity";
import { SizeModel } from "../../../size/data";
import { ColorModel } from "../../../color/data";


export class VariantPersistor {
    async get(): Promise<Variant[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await VariantModel.findAll();
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getById(id: string): Promise<Variant> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await VariantModel.findOne({
                    where: { id: id }
                });
                if (resp)
                    res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getByProductId(productId: string): Promise<Variant> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await VariantModel.findOne({
                    where: { productId },
                    include: [
                        {
                            model: SizeModel,
                            as: 'size'
                        },
                        {
                            model: ColorModel,
                            as: 'color'
                        }
                    ]
                });
                if (resp)
                    res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(body: Variant, transaction?: Transaction): Promise<Variant> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await VariantModel.create({
                    ...body,
                    createdAt: new Date()
                } as any, transaction ? { transaction } : {});
                if (resp)
                    res(resp as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, body: Partial<Variant> & {
        colorId?: string;
        sizeId?: string;
        stockId?: string;
        productId?: string;
    }, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                await VariantModel.update(body, {
                    where: { id: id },
                    transaction: transaction
                });
                res(id);
            } catch (err) {
                rej(err)
            }
        })
    }

    async updateDefault(id: string, isDefault: boolean, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const addressInfo = await VariantModel.update({ price: isDefault ? 1 : 0 } as any, {
                    where: { id: id },
                    transaction: transaction
                });
                if (addressInfo[0] > 0)
                    res(id);
            } catch (err) {
                rej(err)
            }
        })
    }

    async delete(id: string, transaction?: Transaction): Promise<number> {
        return new Promise(async (res, rej) => {
            try {
                const address = await VariantModel.destroy({
                    where: { id: id },
                    transaction: transaction
                });
                res(address);
            } catch (err) {
                rej(err)
            }
        })
    }
}