import { Transaction } from "sequelize";
import ProductModel from "..";
import SubCategoryModel from "../../../subCategory/data/subCategory";
import { Product } from "../../entity";
import { StockModel } from "../../../stock/data";
import { VariantModel } from "../../../variant/data";
import { ColorModel } from "../../../color/data";
import { SizeModel } from "../../../size/data";

export class ProductPersistor {
    async get(): Promise<Product[]> {
        return new Promise(async (res, rej) => {
            try {
                const response = await ProductModel.findAll({
                    include: [{ model: SubCategoryModel, as: 'subCategory' }]
                });
                res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getById(id: string, transaction?: Transaction): Promise<any | null> {
        return new Promise(async (res, rej) => {
            try {
                const response = await ProductModel.findOne({
                    where: { id: id },
                    include: [
                        { model: SubCategoryModel, as: 'subCategory' },
                        { model: StockModel, as: 'stocks' },
                        {
                            model: VariantModel,
                            as: 'variants',
                            include: [
                                { model: ColorModel, as: 'color' },
                                { model: SizeModel, as: 'size' },
                                { model: StockModel, as: 'stock' }
                            ]
                        }
                    ],
                    transaction
                });
                if (response)
                    res(response as any);
                else res(null)
            } catch (err) {
                rej(err)
            }
        })
    }

    async getByName(name: string): Promise<Product | null> {
        return new Promise(async (res, rej) => {
            try {
                const response = await ProductModel.findOne({
                    where: { name: name },
                    include: [
                        { model: SubCategoryModel, as: 'subCategory' }
                    ]
                });
                if (response)
                    res(response as any);
                else res(null)
            } catch (err) {
                rej(err)
            }
        })
    }

    async getBySubCategroyId(subCategoryId: string): Promise<Product[]> {
        return new Promise(async (res, rej) => {
            try {
                const response = await ProductModel.findAll({
                    where: { subCategoryId: subCategoryId },
                    include: [{ model: SubCategoryModel, as: 'subCategory' }]
                });
                if (response)
                    res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(payload: Product, transaction?: Transaction): Promise<Product> {
        return new Promise(async (res, rej) => {
            try {
                if (!payload.subCategory?.id) {
                    rej("SubCategory Id should not be null")
                    return;
                }
                const response = await ProductModel.create({
                    name: payload.name,
                    description: payload.description,
                    type: payload.type,
                    createdAt: new Date(),
                    subCategoryId: payload.subCategory.id
                }, transaction ? { transaction } : {});
                if (response)
                    res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, payload: {
        name?: string;
        description?: string;
        type?: string;
        subCategory?: { id?: string };
    }, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const values: Record<string, unknown> = {};
                if (payload.name !== undefined) values.name = payload.name;
                if (payload.description !== undefined) values.description = payload.description;
                if (payload.type !== undefined) values.type = payload.type;
                if (payload.subCategory !== undefined) {
                    if (!payload.subCategory.id) {
                        rej(new Error("SubCategory Id should not be null"));
                        return;
                    }
                    values.subCategoryId = payload.subCategory.id;
                }

                if (Object.keys(values).length === 0) {
                    res(id);
                    return;
                }

                await ProductModel.update(values, {
                    where: { id: id },
                    transaction
                });
                res(id);
            } catch (err) {
                rej(err)
            }
        })
    }
}