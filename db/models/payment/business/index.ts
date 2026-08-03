import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { Payment } from "../entity";
import { PaymentPersistor } from "../data/persistor";
import { Transaction } from "sequelize";
import { InvoicePersistor } from "../../invoice/data/persistor";

export class PaymentManagement {

    async paymentById(id: string): Promise<Payment> {
        return new Promise(async (res, rej) => {
            try {
                const response = await new PaymentPersistor().getById(id);
                if (!response) {
                    return rej(new ApiError("Payment not found", StatusCodes.NOT_FOUND))
                }
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async paymentByInvoiceId(invoiceId: string): Promise<Payment[]> {
        return new Promise(async (res, rej) => {
            try {
                const invoice = await new InvoicePersistor().getById(invoiceId);
                if (!invoice) {
                    return rej(new ApiError('Invoice not found', StatusCodes.NOT_FOUND))
                }
                const response = await new PaymentPersistor().getByInvoiceId(invoiceId);
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async createPayment(payload: Payment, transaction?: Transaction): Promise<Payment> {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorBody(payload);
                if (err?.length) {
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const response = await new PaymentPersistor().create(payload, transaction)
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async updatePayment(id: string, payload: Payment): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const response = await new PaymentPersistor().update(id, payload);
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    validatorBody(payload: Payment) {
        const missingAttributes = []
        if (!payload.status) {
            missingAttributes.push("status")
        }
        if (!payload.invoice?.id) {
            missingAttributes.push("invoice id")
        }
        return missingAttributes
    }
}

