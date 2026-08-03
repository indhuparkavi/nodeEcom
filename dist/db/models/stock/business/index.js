"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockManagement = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const persistor_1 = require("../data/persistor");
const connection_1 = require("../../../connection");
class StockManagement {
    async stockById(id) {
        return new Promise(async (res, rej) => {
            try {
                const stock = await new persistor_1.StockPersistor().getById(id);
                if (!stock) {
                    return rej(new entitys_1.default("Stock not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(stock);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async stockByLocationId(locationId) {
        return new Promise(async (res, rej) => {
            try {
                const stock = await new persistor_1.StockPersistor().getByLocationId(locationId);
                if (!stock) {
                    return rej(new entitys_1.default("Stock not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(stock);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async stockByProductId(productId) {
        return new Promise(async (res, rej) => {
            try {
                const stock = await new persistor_1.StockPersistor().getByProductId(productId);
                if (!stock) {
                    return rej(new entitys_1.default("Stock not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(stock);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async createStock(stock, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorStockBody(stock);
                if (err?.length) {
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const stockInfo = await new persistor_1.StockPersistor().create(stock, transaction);
                res(stockInfo);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async updateStock(id, stock) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const stockInfo = await new persistor_1.StockPersistor().update(id, stock, transaction);
                await transaction.commit();
                res(stockInfo);
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    async reserveStock(productId, locationId, quantity, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const stock = await new persistor_1.StockPersistor().getByProductAndLocation(productId, locationId);
                if (!stock) {
                    return rej(new entitys_1.default("Stock not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                const available = Number(stock.quantityAvailable || 0);
                const reserved = Number(stock.quantityReserved || 0);
                if (available < quantity) {
                    return rej(new entitys_1.default("Insufficient stock availability", http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const updatedStock = {
                    ...stock,
                    quantityAvailable: available - quantity,
                    quantityReserved: reserved + quantity,
                };
                await new persistor_1.StockPersistor().update(stock.id, updatedStock, transaction);
                res(updatedStock);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async releaseStock(productId, locationId, quantity, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const stock = await new persistor_1.StockPersistor().getByProductAndLocation(productId, locationId);
                if (!stock) {
                    return rej(new entitys_1.default("Stock not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                const available = Number(stock.quantityAvailable || 0);
                const reserved = Number(stock.quantityReserved || 0);
                const nextReserved = Math.max(0, reserved - quantity);
                const updatedStock = {
                    ...stock,
                    quantityReserved: nextReserved,
                    quantityAvailable: available + quantity,
                };
                await new persistor_1.StockPersistor().update(stock.id, updatedStock, transaction);
                res(updatedStock);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async deductStock(productId, locationId, quantity, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const stock = await new persistor_1.StockPersistor().getByProductAndLocation(productId, locationId);
                if (!stock) {
                    return rej(new entitys_1.default("Stock not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                const available = Number(stock.quantityAvailable || 0);
                const reserved = Number(stock.quantityReserved || 0);
                if (available + reserved < quantity) {
                    return rej(new entitys_1.default("Insufficient stock", http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const nextReserved = Math.max(0, reserved - Math.min(quantity, reserved));
                const nextAvailable = Math.max(0, available - Math.max(0, quantity - reserved));
                const updatedStock = {
                    ...stock,
                    quantityReserved: nextReserved,
                    quantityAvailable: nextAvailable,
                };
                await new persistor_1.StockPersistor().update(stock.id, updatedStock, transaction);
                res(updatedStock);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    validatorStockBody(stock) {
        const missingAttributes = [];
        if (stock.quantityTotal === undefined || stock.quantityTotal === null) {
            missingAttributes.push("quantityTotal");
        }
        if (stock.quantityAvailable === undefined || stock.quantityAvailable === null) {
            missingAttributes.push("quantityAvailable");
        }
        if (!stock.productId) {
            missingAttributes.push("productId");
        }
        if (!stock.locationId) {
            missingAttributes.push("locationId");
        }
        if (!stock.status) {
            missingAttributes.push("status");
        }
        return missingAttributes;
    }
}
exports.StockManagement = StockManagement;
//# sourceMappingURL=index.js.map