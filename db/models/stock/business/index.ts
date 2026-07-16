import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { StockPersistor } from "../data/persistor";
import { Stock } from "../entity";
import { Transaction } from "sequelize";
import { sequelize } from "../../../connection";


export class StockManagement {

    async stockById(id: string): Promise<Stock> {
        return new Promise(async (res, rej) => {
            try {
                const stock = new StockPersistor().getById(id);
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
                const stock = new StockPersistor().getById(locationId);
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
                const stock = new StockPersistor().getByProductId(productId);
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

