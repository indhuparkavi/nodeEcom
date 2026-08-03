import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { Product } from "../entity";
import { ProductPersistor } from "../data/persistor";
import { SubCategoryManagement } from "../../subCategory/services";
import { sequelize } from "../../../connection";
import { VariantManagement } from "../../variant/business";
import { StockManagement } from "../../stock/business";

export class ProductManagement {

    async products(): Promise<Product[]> {
        return new Promise(async (res, rej) => {
            try {
                const response = await new ProductPersistor().get();
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async productById(id: string): Promise<any | null> {
        return new Promise(async (res, rej) => {
            try {
                const product = await new ProductPersistor().getById(id);
                const stock = await new StockManagement().stockByProductId(id).catch(() => null);
                const variant = await new VariantManagement().variantByProductId(id).catch(() => null);
                const response = {
                    ...product,
                    stock,
                    variant,
                }
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async productsBySubCategoryId(subCategoryId: string): Promise<Product[]> {
        return new Promise(async (res, rej) => {
            try {
                const subCategory = await new SubCategoryManagement().getById(subCategoryId);
                if (!subCategory) {
                    return rej(new ApiError('Subcategory not found', StatusCodes.NOT_FOUND))
                }
                const response = await new ProductPersistor().getBySubCategroyId(subCategoryId);
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async productsByLoctionId(subCategoryId: string): Promise<Product[]> {
        return new Promise(async (res, rej) => {
            try {
                const subCategory = await new SubCategoryManagement().getById(subCategoryId);
                if (!subCategory) {
                    return rej(new ApiError('Subcategory not found', StatusCodes.NOT_FOUND))
                }
                const response = await new ProductPersistor().getBySubCategroyId(subCategoryId);
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async createProduct(payload: any): Promise<Product> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const err = this.validatorBody(payload);
                if (err?.length) {
                    await transaction.rollback();
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const productPersistor = new ProductPersistor();
                const response = await productPersistor.create(payload, transaction);

                if (payload.stock) {
                    const stockPayload = {
                        ...payload.stock,
                        productId: response.id,
                    }
                    const stockResponse = await new StockManagement().createStock(stockPayload as any, transaction)
                    if (payload.variant) {
                        const variantPayload = {
                            ...payload.variant,
                            productId: response.id,
                            stockId: stockResponse.id
                        }
                        await new VariantManagement().createVariant(variantPayload, transaction);
                    }
                }

                await transaction.commit();
                res(response);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    async updateProduct(id: string, payload: Product): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const response = await new ProductPersistor().update(id, payload);
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    validatorBody(body: any) {
        const missingAttributes = []
        if (!body.name) {
            missingAttributes.push("name")
        }
        if (!body.description) {
            missingAttributes.push("description")
        }
        if (!body.subCategory?.id) {
            missingAttributes.push("subCategory id")
        }
        return missingAttributes
    }
}

