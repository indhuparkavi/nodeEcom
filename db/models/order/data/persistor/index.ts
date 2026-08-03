import { Transaction } from "sequelize";
import OrderModel from "..";
import UserModel from "../../../user/data/user";
import { Order } from "../../entity";

export class OrderPersistor {

    async getByUserId(id: string): Promise<Order[]> {
        return new Promise(async (res, rej) => {
            try {
                const response = await OrderModel.findAll({
                    include: [
                        { model: UserModel }
                    ]
                });
                res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }
    async getById(id: string): Promise<Order> {
        return new Promise(async (res, rej) => {
            try {
                const response = await OrderModel.findOne({
                    where: { id: id },
                });
                if (response)
                    res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(payload: Order, transaction?: Transaction): Promise<Order> {
        return new Promise(async (res, rej) => {
            try {
                const orderedBy = (payload as any).orderedBy || (payload as any).createdBy || (payload as any).user?.id;
                if (!orderedBy) {
                    rej("OrderedBy user should not be null")
                    return;
                }
                const response = await OrderModel.create({
                    ...payload,
                    orderNo: (payload as any).orderNo || `ORD-${Date.now()}`,
                    orderedDate: new Date(),
                    orderedBy,
                    createdBy: orderedBy,
                    status: (payload as any).status || 'Draft',
                    orderType: (payload as any).orderType || 'Sales',
                } as any, transaction ? { transaction } : {});
                if (response)
                    res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, payload: Order, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const response = await OrderModel.update(payload as any, {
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