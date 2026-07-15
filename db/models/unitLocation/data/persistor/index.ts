import { Transaction } from "sequelize";
import { UnitLocationModel } from "..";
import { UnitLocation } from "../../entity";


export class UnitLocationPersistor {

    async getById(id: string): Promise<UnitLocation> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await UnitLocationModel.findOne({
                    where: { id: id }
                });
                if (resp)
                    res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getByUnitId(unitId: string): Promise<UnitLocation> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await UnitLocationModel.findOne({
                    where: { unitId }
                });
                if (resp)
                    res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(body: UnitLocation, transaction?: Transaction): Promise<UnitLocation> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await UnitLocationModel.create({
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

    async update(id: string, body: UnitLocation, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await UnitLocationModel.update(body, {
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

    async delete(id: string, transaction?: Transaction): Promise<number> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await UnitLocationModel.destroy({
                    where: { id: id },
                    transaction: transaction
                });
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }
}
