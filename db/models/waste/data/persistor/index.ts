import { Transaction } from "sequelize";
import { WasteModel } from "..";
import { Waste } from "../../entity";


export class WastePersistor {
    async get(): Promise<Waste[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await WasteModel.findAll();
                res(resp as unknown as Waste[]);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getById(id: string): Promise<Waste> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await WasteModel.findOne({
                    where: { id: id }
                });
                if (resp)
                    res(resp as unknown as Waste);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(body: Waste): Promise<Waste> {
        return new Promise(async (res, rej) => {
            try {

            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, body: Waste, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await WasteModel.update(body as any, {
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