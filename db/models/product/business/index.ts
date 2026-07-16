import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { Product } from "../entity";
import { ProductPersistor } from "../data/persistor";
import { SubCategoryManagement } from "../../subCategory/services";
import { Transaction } from "sequelize";
import { sequelize } from "../../../connection";
import { VariantManagement } from "../../variant/business";
import { StockManagement } from "../../stock/business";


export class ProductManagement {

    async products(): Promise<Product[]> {
        return new Promise(async (res, rej) => {
            try {
                const response = new ProductPersistor().get();
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async productById(id: string): Promise<any | null> {
        return new Promise(async (res, rej) => {
            try {
                const product = new ProductPersistor().getById(id);
                const stock = new StockManagement().stockByProductId(id);
                const variant = new VariantManagement().variantByProductId(id);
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
                const subCategory = new SubCategoryManagement().getById(subCategoryId);
                if (!subCategory) {
                    return rej(new ApiError('Subcategory not found', StatusCodes.NOT_FOUND))
                }
                const response = new ProductPersistor().getBySubCategroyId(subCategoryId);
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }
    async productsByLoctionId(subCategoryId: string): Promise<Product[]> {
        return new Promise(async (res, rej) => {
            try {
                const subCategory = new SubCategoryManagement().getById(subCategoryId);
                if (!subCategory) {
                    return rej(new ApiError('Subcategory not found', StatusCodes.NOT_FOUND))
                }
                const response = new ProductPersistor().getBySubCategroyId(subCategoryId);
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
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const productPersistor = new ProductPersistor()
                const response = await productPersistor.create(payload, transaction);
                const variantPayload = {
                    ...payload.variant,
                    productId: response.id,
                    stock: {
                        ...payload.stock,
                        productId: response.id,
                    },
                }
                await new VariantManagement().createVariant(variantPayload, transaction);
            } catch (err) {
                console.log(err)
                rej(err)
            }
        })
    }

    async updateProduct(id: string, payload: Product): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const response = new ProductPersistor().update(id, payload);
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    // async deleteProduct(id: string): Promise<number> {
    //     return new Promise(async (res, rej) => {
    //         try {
    //             const response = new ProductPersistor().delete(id);
    //             res(response);
    //         } catch (err) {
    //             rej(err)
    //         }
    //     })
    // }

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
        if (!body.stock) {
            missingAttributes.push("stock")
        }
        if (!body.variant) {
            missingAttributes.push("variant")
        }
        return missingAttributes
    }

}

