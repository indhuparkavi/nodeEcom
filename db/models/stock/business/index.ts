import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { StockPersistor } from "../data/persistor";
import { Stock } from "../entity";
import { Transaction } from "sequelize";
import { sequelize } from "../../../connection";

export class StockManagement {

    async listStocks(): Promise<Stock[]> {
        return new StockPersistor().get();
    }

    async stockById(id: string): Promise<Stock> {
        return new Promise(async (res, rej) => {
            try {
                const stock = await new StockPersistor().getById(id);
                if (!stock) {
                    return rej(new ApiError("Stock not found", StatusCodes.NOT_FOUND))
                }
                res(stock);
            } catch (err) {
                rej(err)
            }
        })
    }

    async stockByLocationId(locationId: string): Promise<Stock> {
        return new Promise(async (res, rej) => {
            try {
                const stock = await new StockPersistor().getByLocationId(locationId);
                if (!stock) {
                    return rej(new ApiError("Stock not found", StatusCodes.NOT_FOUND))
                }
                res(stock);
            } catch (err) {
                rej(err)
            }
        })
    }

    async stockByProductId(productId: string): Promise<Stock> {
        return new Promise(async (res, rej) => {
            try {
                const stock = await new StockPersistor().getByProductId(productId);
                if (!stock) {
                    return rej(new ApiError("Stock not found", StatusCodes.NOT_FOUND))
                }
                res(stock);
            } catch (err) {
                rej(err)
            }
        })
    }

    async createStock(stock: Stock, transaction?: Transaction): Promise<Stock> {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorStockBody(stock);
                if (err?.length) {
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const stockInfo = await new StockPersistor().create(stock, transaction)
                res(stockInfo);
            } catch (err) {
                rej(err)
            }
        })
    }

    async updateStock(id: string, stock: Stock): Promise<string> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const stockInfo = await new StockPersistor().update(id, stock, transaction);
                await transaction.commit();
                res(stockInfo);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    async reserveStock(productId: string, locationId: string, quantity: number, transaction?: Transaction): Promise<Stock> {
        return new Promise(async (res, rej) => {
            try {
                const stock = await new StockPersistor().getByProductAndLocation(productId, locationId);
                if (!stock) {
                    return rej(new ApiError("Stock not found", StatusCodes.NOT_FOUND))
                }
                const available = Number(stock.quantityAvailable || 0);
                const reserved = Number(stock.quantityReserved || 0);
                if (available < quantity) {
                    return rej(new ApiError("Insufficient stock availability", StatusCodes.BAD_REQUEST))
                }
                const updatedStock = {
                    ...stock,
                    quantityAvailable: available - quantity,
                    quantityReserved: reserved + quantity,
                } as any;
                await new StockPersistor().update(stock.id!, updatedStock, transaction);
                res(updatedStock);
            } catch (err) {
                rej(err)
            }
        })
    }

    async releaseStock(productId: string, locationId: string, quantity: number, transaction?: Transaction): Promise<Stock> {
        return new Promise(async (res, rej) => {
            try {
                const stock = await new StockPersistor().getByProductAndLocation(productId, locationId);
                if (!stock) {
                    return rej(new ApiError("Stock not found", StatusCodes.NOT_FOUND))
                }
                const available = Number(stock.quantityAvailable || 0);
                const reserved = Number(stock.quantityReserved || 0);
                const released = Math.min(quantity, reserved);
                const nextReserved = reserved - released;
                const updatedStock = {
                    ...stock,
                    quantityReserved: nextReserved,
                    quantityAvailable: available + released,
                } as any;
                await new StockPersistor().update(stock.id!, updatedStock, transaction);
                res(updatedStock);
            } catch (err) {
                rej(err)
            }
        })
    }

    async addStock(productId: string, locationId: string, quantity: number, transaction?: Transaction): Promise<Stock> {
        return new Promise(async (res, rej) => {
            try {
                const stock = await new StockPersistor().getByProductAndLocation(productId, locationId);
                if (!stock) {
                    const created = await this.createStock({
                        quantityTotal: quantity,
                        quantityAvailable: quantity,
                        quantityReserved: 0,
                        quantityOrdered: 0,
                        productId,
                        locationId,
                        status: 'Active',
                    } as Stock, transaction);
                    res(created);
                    return;
                }
                const available = Number(stock.quantityAvailable || 0);
                const total = Number(stock.quantityTotal || 0);
                await new StockPersistor().update(stock.id!, {
                    quantityAvailable: available + quantity,
                    quantityTotal: total + quantity,
                }, transaction);
                res({ ...stock, quantityAvailable: available + quantity, quantityTotal: total + quantity } as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async deductStock(productId: string, locationId: string, quantity: number, transaction?: Transaction): Promise<Stock> {
        return new Promise(async (res, rej) => {
            try {
                const stock = await new StockPersistor().getByProductAndLocation(productId, locationId);
                if (!stock) {
                    return rej(new ApiError("Stock not found", StatusCodes.NOT_FOUND))
                }
                const available = Number(stock.quantityAvailable || 0);
                const reserved = Number(stock.quantityReserved || 0);
                if (available + reserved < quantity) {
                    return rej(new ApiError("Insufficient stock", StatusCodes.BAD_REQUEST))
                }
                const nextReserved = Math.max(0, reserved - Math.min(quantity, reserved));
                const nextAvailable = Math.max(0, available - Math.max(0, quantity - reserved));
                const quantityTotal = Number(stock.quantityTotal || 0);
                const updatedStock = {
                    ...stock,
                    quantityReserved: nextReserved,
                    quantityAvailable: nextAvailable,
                    quantityTotal: Math.max(0, quantityTotal - quantity),
                } as any;
                await new StockPersistor().update(stock.id!, updatedStock, transaction);
                res(updatedStock);
            } catch (err) {
                rej(err)
            }
        })
    }

    validatorStockBody(stock: Stock) {
        const missingAttributes = []
        if (stock.quantityTotal === undefined || stock.quantityTotal === null) {
            missingAttributes.push("quantityTotal")
        }
        if (stock.quantityAvailable === undefined || stock.quantityAvailable === null) {
            missingAttributes.push("quantityAvailable")
        }
        if (!stock.productId) {
            missingAttributes.push("productId")
        }
        if (!stock.locationId) {
            missingAttributes.push("locationId")
        }
        if (!stock.status) {
            missingAttributes.push("status")
        }
        return missingAttributes
    }
}

