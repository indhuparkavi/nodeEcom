"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerManagement = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const persistor_1 = require("../data/persistor");
const connection_1 = require("../../../connection");
class LedgerManagement {
    async ledgerById(id) {
        return new Promise(async (res, rej) => {
            try {
                const ledger = await new persistor_1.LedgerPersistor().getByUserId(id);
                if (!ledger) {
                    return rej(new entitys_1.default("Ledger not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(ledger);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async createLedger(ledger, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorLedgerBody(ledger);
                if (err?.length) {
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const ledgerInfo = await new persistor_1.LedgerPersistor().create(ledger, transaction);
                res(ledgerInfo);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async updateLedger(id, ledger, userId) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const ledgerInfo = await new persistor_1.LedgerPersistor().update(id, ledger, transaction);
                await transaction.commit();
                res(ledgerInfo);
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    validatorLedgerBody(ledger) {
        const missingAttributes = [];
        if (!ledger.productId) {
            missingAttributes.push("productId");
        }
        if (ledger.quantity === undefined || ledger.quantity === null) {
            missingAttributes.push("quantity");
        }
        if (ledger.price === undefined || ledger.price === null) {
            missingAttributes.push("price");
        }
        if (!ledger.uom) {
            missingAttributes.push("uom");
        }
        return missingAttributes;
    }
}
exports.LedgerManagement = LedgerManagement;
//# sourceMappingURL=index.js.map