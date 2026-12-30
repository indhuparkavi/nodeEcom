import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { VariantPersistor } from "../data/persistor";
import { Variant } from "../entity";
import { sequelize } from "../../../connection";
import { Transaction } from "sequelize";

export class VariantManagement {

    async variantById(id: string): Promise<Variant> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new VariantPersistor().getById(id);
                if (!resp) {
                    return rej(new ApiError("Invaild ID", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async variantByProductId(productId: string): Promise<Variant> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new VariantPersistor().getByProductId(productId);
                if (!resp) {
                    return rej(new ApiError("Invaild ID", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async createVariant(body: any, transaction?: Transaction): Promise<Variant> {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorBody(body);
                if (err?.length) {
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const resp = await new VariantPersistor().create(body, transaction)
                res(resp);
            } catch (err) {
                rej(err);
            }
        })
    }

    async updateVariant(id: string, body: Variant): Promise<string> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const resp = await new VariantPersistor().update(id, body, transaction);
                await transaction.commit();
                res(resp);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    validatorBody(body: any) {
        const missingAttributes = []
        if (body.price === undefined || body.price === null) {
            missingAttributes.push("price")
        }
        if (!body.productId) {
            missingAttributes.push("productId")
        }
        if (!body.stockId) {
            missingAttributes.push("stockId")
        }
        if (!body.image) {
            missingAttributes.push("image")
        }
        return missingAttributes
    }
}
