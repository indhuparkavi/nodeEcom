import { Transaction } from "sequelize";
import { StockModel } from "..";
import { Stock } from "../../entity";
import ProductModel from "../../../product/data";
import { LocationModel } from "../../../location/data";

export class StockPersistor {
    async get(): Promise<Stock[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await StockModel.findAll({
                    include: [
                        { model: ProductModel, as: 'product' },
                        { model: LocationModel, as: 'location' }
                    ]
                });
                res(resp as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getById(id: string): Promise<Stock> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await StockModel.findOne({
                    where: { id: id }
                });
                if (resp)
                    res(resp as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getByLocationId(locationId: string): Promise<Stock> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await StockModel.findOne({
                    where: { locationId },
                    include: [
                        {
                            model: ProductModel,
                            as: 'product'
                        }
                    ]
                });
                if (resp)
                    res(resp as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getByProductId(productId: string): Promise<Stock> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await StockModel.findOne({
                    where: { productId }
                });
                if (resp)
                    res(resp as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getByProductAndLocation(productId: string, locationId: string): Promise<Stock | null> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await StockModel.findOne({
                    where: { productId, locationId }
                });
                res(resp as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(body: Stock, transaction?: Transaction): Promise<Stock> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await StockModel.create({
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

    async update(id: string, body: Partial<Stock>, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                if (Object.keys(body).length === 0) {
                    res(id);
                    return;
                }
                await StockModel.update(body, {
                    where: { id: id },
                    transaction: transaction
                });
                res(id);
            } catch (err) {
                rej(err)
            }
        })
    }
}