import { Transaction } from "sequelize";
import InvoiceModel from "..";
import OrderModel from "../../../order/data";
import UserModel from "../../../user/data/user";
import { Invoice } from "../../entity";

export class InvoicePersistor {

    async getAll(): Promise<Invoice[]> {
        return new Promise(async (res, rej) => {
            try {
                const response = await InvoiceModel.findAll({
                    order: [["createdAt", "DESC"]],
                });
                res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getById(id: string): Promise<Invoice> {
        return new Promise(async (res, rej) => {
            try {
                const response = await InvoiceModel.findOne({
                    where: { id: id },
                    include: [
                        { model: OrderModel },
                        { model: UserModel }
                    ]
                });
                if (response)
                    res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getByOrderId(orderId: string): Promise<Invoice | null> {
        if (!orderId) {
            throw new Error("Order Id should not be null");
        }
        const response = await InvoiceModel.findOne({
            where: { orderId }
        });
        return response as any;
    }

    async create(payload: Invoice, transaction?: Transaction): Promise<Invoice> {
        return new Promise(async (res, rej) => {
            try {
                const response = await InvoiceModel.create({
                    ...payload,
                    createdAt: new Date(),
                } as any, transaction ? { transaction } : {});
                if (response)
                    res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }
}