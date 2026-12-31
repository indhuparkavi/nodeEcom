import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { LedgerPersistor } from "../data/persistor";
import { Ledger } from "../entity";
import { Transaction } from "sequelize";
import { sequelize } from "../../../connection";

export class LedgerManagement {

    async getLedger(): Promise<Ledger[]> {
        return new LedgerPersistor().get();
    }

    async ledgerById(id: string): Promise<Ledger[]> {
        return new Promise(async (res, rej) => {
            try {
                const ledger = await new LedgerPersistor().getByUserId(id);
                if (!ledger) {
                    return rej(new ApiError("Ledger not found", StatusCodes.NOT_FOUND))
                }
                res(ledger);
            } catch (err) {
                rej(err)
            }
        })
    }

    async createLedger(ledger: Ledger, transaction?: Transaction): Promise<Ledger> {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorLedgerBody(ledger);
                if (err?.length) {
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const ledgerInfo = await new LedgerPersistor().create(ledger, transaction)
                res(ledgerInfo);
            } catch (err) {
                rej(err)
            }
        })
    }

    async updateLedger(id: string, ledger: Ledger, userId: string): Promise<string> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const ledgerInfo = await new LedgerPersistor().update(id, ledger, transaction);
                await transaction.commit();
                res(ledgerInfo);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    validatorLedgerBody(ledger: Ledger) {
        const missingAttributes = []
        if (!ledger.productId) {
            missingAttributes.push("productId")
        }
        if (ledger.quantity === undefined || ledger.quantity === null) {
            missingAttributes.push("quantity")
        }
        if (ledger.price === undefined || ledger.price === null) {
            missingAttributes.push("price")
        }
        if (!ledger.uom) {
            missingAttributes.push("uom")
        }
        return missingAttributes
    }
}

