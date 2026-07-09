import { Transaction } from "sequelize";
import { ShopModel } from "..";
import { Shop } from "../../entity";


export class ShopPersistor {
    async get(): Promise<Shop[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await ShopModel.findAll();
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }
    async getById(id: string): Promise<Shop> {
        return new Promise(async (res, rej) => {
            try {
                const shop = await ShopModel.findOne({
                    where: { id: id }
                });
                if (shop)
                    res(shop);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(shopInfo: Shop, transaction?: Transaction): Promise<Shop> {
        return new Promise(async (res, rej) => {
            try {
                const shop = await ShopModel.create({
                    ...shopInfo,
                    createdAt: new Date()
                } as any, { transaction: transaction });
                if (shop)
                    res(shop as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, shop: Shop, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const shopInfo = await ShopModel.update(shop, {
                    where: { id: id },
                    transaction: transaction
                });
                if (shopInfo[0] > 0)
                    res(id);
            } catch (err) {
                rej(err)
            }
        })
    }

}