import { Transaction } from "sequelize";
import { LedgerModel } from "..";
import { Ledger } from "../../entity";

export class LedgerPersistor {
    async get(): Promise<Ledger[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await LedgerModel.findAll();
                res(resp as any);
            } catch (err) {
                rej(err)
            }
        })
    }
    async getById(id: string): Promise<Ledger> {
        return new Promise(async (res, rej) => {
            try {
                const ledger = await LedgerModel.findOne({
                    where: { id: id }
                });
                if (ledger)
                    res(ledger as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getByUserId(userId: string): Promise<Ledger[]> {
        return new Promise(async (res, rej) => {
            try {
                const ledger = await LedgerModel.findAll({
                    where: { createdBy: userId }
                });
                res(ledger as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(ledgerInfo: Ledger, transaction?: Transaction): Promise<Ledger> {
        return new Promise(async (res, rej) => {
            try {
                const ledger = await LedgerModel.create({
                    ...ledgerInfo,
                    createdAt: new Date()
                } as any, transaction ? { transaction } : {});
                if (ledger)
                    res(ledger as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, ledger: Ledger, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const ledgerInfo = await LedgerModel.update(ledger as any, {
                    where: { id: id },
                    transaction: transaction
                });
                if (ledgerInfo[0] > 0)
                    res(id);
            } catch (err) {
                rej(err)
            }
        })
    }
}
