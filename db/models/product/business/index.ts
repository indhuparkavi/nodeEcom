import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { Product } from "../entity";
import { ProductPersistor } from "../data/persistor";
import { SubCategoryManagement } from "../../subCategory/services";
import { sequelize } from "../../../connection";
import { VariantManagement } from "../../variant/business";
import { VariantPersistor } from "../../variant/data/persistor";
import { StockManagement } from "../../stock/business";
import { StockPersistor } from "../../stock/data/persistor";
import { Stock } from "../../stock/entity";
import { Variant } from "../../variant/entity";
import { ColorModel } from "../../color/data";
import { SizeModel } from "../../size/data";

type ProductPayload = Omit<Partial<Product>, "subCategory"> & {
    subCategory?: { id?: string };
    stock?: Partial<Stock>;
    variant?: Omit<Partial<Variant>, "color" | "size" | "stock"> & {
        id?: string;
        colorId?: string;
        sizeId?: string;
        color?: { id?: string } | string | null;
        size?: { id?: string } | string | null;
        stockId?: string;
    };
};

type StockFields = {
    locationId?: string;
    quantityTotal?: number;
    quantityAvailable?: number;
    quantityReserved?: number;
    quantityOrdered?: number;
    status?: string;
};

type VariantFields = {
    price?: number;
    image?: string;
    type?: string;
    colorId?: string;
    sizeId?: string;
    productId?: string;
    stockId?: string;
};

export class ProductManagement {
    async products(): Promise<Product[]> {
        return new ProductPersistor().get();
    }

    async productById(id: string): Promise<any | null> {
        const product = await new ProductPersistor().getById(id);
        if (!product) {
            throw new ApiError("Product not found", StatusCodes.NOT_FOUND);
        }
        return product.toJSON();
    }

    async productsBySubCategoryId(subCategoryId: string): Promise<Product[]> {
        const subCategory = await new SubCategoryManagement().getById(subCategoryId);
        if (!subCategory) {
            throw new ApiError("Subcategory not found", StatusCodes.NOT_FOUND);
        }
        return new ProductPersistor().getBySubCategroyId(subCategoryId);
    }

    async productsByLoctionId(subCategoryId: string): Promise<Product[]> {
        return this.productsBySubCategoryId(subCategoryId);
    }

    async createProduct(payload: ProductPayload): Promise<Product> {
        const err = this.validatorBody(payload);
        if (err.length) {
            throw new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST);
        }
        if (payload.variant && !payload.stock) {
            throw new ApiError("A stock record is required when creating a product variant", StatusCodes.BAD_REQUEST);
        }
        await this.validateVariantRelations(payload.variant);
        await this.validateSubCategory(payload.subCategory?.id);

        const transaction = await sequelize.transaction();
        try {
            const productPersistor = new ProductPersistor();
            const product = await productPersistor.create(payload as Product, transaction);
            let stock: Stock | undefined;

            if (payload.stock) {
                stock = await new StockManagement().createStock({
                    ...this.stockFields(payload.stock),
                    productId: product.id,
                } as Stock, transaction);
            }

            if (payload.variant && stock) {
                await new VariantManagement().createVariant({
                    ...this.variantFields(payload.variant),
                    productId: product.id,
                    stockId: stock.id,
                }, transaction);
            }

            const response = await productPersistor.getById(product.id!, transaction);
            await transaction.commit();
            return response?.toJSON() as Product;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    async updateProduct(id: string, payload: ProductPayload): Promise<any> {
        if (payload.subCategory !== undefined) {
            if (!payload.subCategory.id) {
                throw new ApiError("SubCategory Id should not be null", StatusCodes.BAD_REQUEST);
            }
            await this.validateSubCategory(payload.subCategory.id);
        }
        await this.validateVariantRelations(payload.variant);

        const transaction = await sequelize.transaction();
        try {
            const productPersistor = new ProductPersistor();
            const product = await productPersistor.getById(id, transaction);
            if (!product) {
                throw new ApiError("Product not found", StatusCodes.NOT_FOUND);
            }

            await productPersistor.update(id, payload, transaction);
            const current = product.toJSON() as {
                stocks?: Stock[];
                variants?: Variant[];
            };
            const stocks = current.stocks ?? [];
            let updatedStock: Stock | undefined;

            if (payload.stock) {
                const stockId = payload.stock.id;
                let existingStock: Stock | undefined;
                if (stockId) {
                    existingStock = stocks.find((stock) => stock.id === stockId);
                    if (!existingStock) {
                        throw new ApiError("Stock does not belong to this product", StatusCodes.BAD_REQUEST);
                    }
                } else if (payload.stock.locationId) {
                    existingStock = stocks.find((stock) => stock.locationId === payload.stock?.locationId);
                } else if (stocks.length === 1) {
                    existingStock = stocks[0];
                } else if (stocks.length > 1) {
                    throw new ApiError("Specify stock id or locationId when a product has multiple stock records", StatusCodes.BAD_REQUEST);
                }

                if (existingStock?.id) {
                    await new StockPersistor().update(
                        existingStock.id,
                        this.stockFields(payload.stock),
                        transaction
                    );
                    updatedStock = { ...existingStock, ...this.stockFields(payload.stock) };
                } else {
                    updatedStock = await new StockManagement().createStock({
                        ...this.stockFields(payload.stock),
                        productId: id,
                    } as Stock, transaction);
                }
            }

            if (payload.variant) {
                const variants = current.variants ?? [];
                let existingVariant: Variant | undefined;
                if (payload.variant.id) {
                    existingVariant = variants.find((variant) => variant.id === payload.variant?.id);
                    if (!existingVariant) {
                        throw new ApiError("Variant does not belong to this product", StatusCodes.BAD_REQUEST);
                    }
                } else if (variants.length === 1) {
                    existingVariant = variants[0];
                }

                const variantStockId = payload.variant.stockId
                    ?? existingVariant?.stockId
                    ?? updatedStock?.id
                    ?? (stocks.length === 1 ? stocks[0].id : undefined);
                if (!variantStockId || ![...stocks, ...(updatedStock ? [updatedStock] : [])].some((stock) => stock.id === variantStockId)) {
                    throw new ApiError("A stock record belonging to this product is required for the variant", StatusCodes.BAD_REQUEST);
                }

                const variantFields = {
                    ...this.variantFields(payload.variant),
                    productId: id,
                    stockId: variantStockId,
                };
                if (existingVariant?.id) {
                    await new VariantPersistor().update(existingVariant.id, variantFields, transaction);
                } else {
                    await new VariantManagement().createVariant(variantFields, transaction);
                }
            }

            const response = await productPersistor.getById(id, transaction);
            await transaction.commit();
            return response?.toJSON();
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    validatorBody(body: ProductPayload) {
        const missingAttributes: string[] = [];
        if (!body.name) {
            missingAttributes.push("name");
        }
        if (!body.description) {
            missingAttributes.push("description");
        }
        if (!body.subCategory?.id) {
            missingAttributes.push("subCategory id");
        }
        return missingAttributes;
    }

    private async validateSubCategory(subCategoryId?: string): Promise<void> {
        if (!subCategoryId || !await new SubCategoryManagement().getById(subCategoryId)) {
            throw new ApiError("Subcategory not found", StatusCodes.NOT_FOUND);
        }
    }

    private async validateVariantRelations(variant?: ProductPayload["variant"]): Promise<void> {
        if (!variant) {
            return;
        }
        if (variant.color !== undefined && variant.color !== null
            && (typeof variant.color !== "object" || !variant.color.id)) {
            throw new ApiError("Variant color must include an id", StatusCodes.BAD_REQUEST);
        }
        if (variant.size !== undefined && variant.size !== null
            && (typeof variant.size !== "object" || !variant.size.id)) {
            throw new ApiError("Variant size must include an id", StatusCodes.BAD_REQUEST);
        }
        const colorId = typeof variant.color === "object" ? variant.color?.id : variant.colorId;
        if (colorId && !await ColorModel.findByPk(colorId)) {
            throw new ApiError("Color not found", StatusCodes.NOT_FOUND);
        }
        const sizeId = typeof variant.size === "object" ? variant.size?.id : variant.sizeId;
        if (sizeId && !await SizeModel.findByPk(sizeId)) {
            throw new ApiError("Size not found", StatusCodes.NOT_FOUND);
        }
    }

    private stockFields(stock: NonNullable<ProductPayload["stock"]>): StockFields {
        return {
            ...(stock.locationId !== undefined && { locationId: stock.locationId }),
            ...(stock.quantityTotal !== undefined && { quantityTotal: stock.quantityTotal }),
            ...(stock.quantityAvailable !== undefined && { quantityAvailable: stock.quantityAvailable }),
            ...(stock.quantityReserved !== undefined && { quantityReserved: stock.quantityReserved }),
            ...(stock.quantityOrdered !== undefined && { quantityOrdered: stock.quantityOrdered }),
            ...(stock.status !== undefined && { status: stock.status }),
        };
    }

    private variantFields(variant: NonNullable<ProductPayload["variant"]>): VariantFields {
        const colorId = typeof variant.color === "object" ? variant.color?.id : variant.colorId;
        const sizeId = typeof variant.size === "object" ? variant.size?.id : variant.sizeId;
        return {
            ...(variant.price !== undefined && { price: variant.price }),
            ...(variant.image !== undefined && { image: variant.image }),
            ...(variant.type !== undefined && { type: variant.type }),
            ...(colorId !== undefined && { colorId }),
            ...(sizeId !== undefined && { sizeId }),
        };
    }
}
