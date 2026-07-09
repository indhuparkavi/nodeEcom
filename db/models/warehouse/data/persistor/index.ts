import { Transaction } from "sequelize";
import { WarehouseModel } from "..";
import { Warehouse } from "../../entity";
import ApiError from "../../../common/entitys";


export class WarehousePersistor {
    async get(): Promise<Warehouse[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await WarehouseModel.findAll();
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }
    async getById(id: string): Promise<Warehouse> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await WarehouseModel.findOne({
                    where: { id: id }
                });
                if (resp)
                    res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(body: Warehouse, transaction?: Transaction): Promise<Warehouse> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await WarehouseModel.create({
                    ...body,
                    createdAt: new Date()
                } as any, { transaction: transaction });
                if (resp)
                    res(resp as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, body: Warehouse, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await WarehouseModel.update(body, {
                    where: { id: id },
                    transaction: transaction
                });
                if (resp[0] > 0)
                    res(id);
            } catch (err) {
                rej(err)
            }
        })
    }
}