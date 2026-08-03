import { Transaction } from "sequelize";
import { UnitModel } from "..";
import { Unit } from "../../entity";


export class UnitPersistor {
    async get(): Promise<Unit[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await UnitModel.findAll();
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }
    async getById(id: string): Promise<Unit> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await UnitModel.findOne({
                    where: { id: id }
                });
                if (resp)
                    res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getByWarehouseId(warehouseId: string): Promise<Unit[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await UnitModel.findAll({
                    where: { warehouseId }
                });
                res(resp as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(body: Unit, transaction?: Transaction): Promise<Unit> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await UnitModel.create({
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

    async update(id: string, body: Unit, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await UnitModel.update(body as any, {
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