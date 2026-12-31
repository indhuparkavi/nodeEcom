import { Transaction } from "sequelize";
import PaymentModel from "..";
import InvoiceModel from "../../../invoice/data";
import { Payment } from "../../entity";

export class PaymentPersistor {

    async getById(id: string): Promise<Payment | null> {
        return new Promise(async (res, rej) => {
            try {
                const response = await PaymentModel.findOne({
                    where: { id: id },
                    include: [
                        { model: InvoiceModel }
                    ]
                });
                res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getByInvoiceId(invoiceId: string): Promise<Payment[]> {
        return new Promise(async (res, rej) => {
            try {
                const response = await PaymentModel.findAll({
                    where: { invoiceId: invoiceId }
                });
                if (response)
                    res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(payload: Payment, transaction?: Transaction): Promise<Payment> {
        return new Promise(async (res, rej) => {
            try {
                const invoiceId = payload.invoiceId || payload.invoice?.id;
                if (!invoiceId) {
                    rej("Invoice Id should not be null")
                    return;
                }
                const response = await PaymentModel.create({
                    ...payload,
                    createdAt: new Date(),
                    invoiceId
                } as any, transaction ? { transaction } : {});
                if (response)
                    res(response as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, payload: Partial<Payment>, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const response = await PaymentModel.update(payload as any, {
                    where: { id: id },
                    transaction: transaction
                });
                if (response[0] > 0)
                    res(id);
                else
                    rej(new Error("Payment not found"));
            } catch (err) {
                rej(err)
            }
        })
    }
}