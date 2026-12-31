import { randomUUID } from "crypto";
import { Transaction } from "sequelize";
import OrderModel from "..";
import UserModel from "../../../user/data/user";
import { Order } from "../../entity";

const createOrderNo = (): string => {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const randomSuffix = randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
    return `ORD-${date}-${randomSuffix}`;
};

export class OrderPersistor {

    async getByUserId(id: string): Promise<Order[]> {
        return new Promise(async (res, rej) => {
            try {
                const response = await OrderModel.findAll({
                    where: { createdBy: id },
                    include: [
                        { model: UserModel, as: "user" }
                    ]
                });
                res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }
    async getById(id: string): Promise<Order | null> {
        const response = await OrderModel.findOne({
            where: { id },
        });
        return response as any;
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
                    orderNo: createOrderNo(),
                    orderedDate: new Date(),
                    orderedBy,
                    createdBy: orderedBy,
                    status: (payload as any).status || (((payload as any).orderType || 'Sales') === 'Purchase' || ((payload as any).orderType || 'Sales') === 'Transfer' ? 'Draft' : 'Pending Payment'),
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