import { Transaction } from "sequelize";
import DeliveryModel from "..";
import OrderModel from "../../../order/data";
import { Delivery } from "../../entity";

export class DeliveryPersistor {

    async getById(id: string): Promise<Delivery> {
        return new Promise(async (res, rej) => {
            try {
                const response = await DeliveryModel.findOne({
                    where: { id: id },
                    include: [
                        { model: OrderModel }
                    ]
                });
                if (response)
                    res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getByOrderId(orderId: string): Promise<Delivery[]> {
        return new Promise(async (res, rej) => {
            try {
                if (!orderId) {
                    return rej(new Error("Order Id should not be null"));
                }
                const response = await DeliveryModel.findAll({
                    where: { orderId: orderId }
                });
                if (response)
                    res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(payload: Delivery, transaction?: Transaction): Promise<Delivery> {
        return new Promise(async (res, rej) => {
            try {
                if (!payload.order?.id) {
                    rej("Order Id should not be null")
                    return;
                }
                const response = await DeliveryModel.create({
                    ...payload,
                    createdAt: new Date(),
                    orderId: payload.order.id
                } as any, transaction ? { transaction } : {});
                if (response)
                    res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, payload: Delivery, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const response = await DeliveryModel.update(payload as any, {
                    where: { id: id },
                    transaction: transaction
                });
                if (response[0] > 0)
                    res(id);
            } catch (err) {
                rej(err)
            }
        })
    }
}