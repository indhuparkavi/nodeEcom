import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { Invoice } from "../entity";
import { InvoicePersistor } from "../data/persistor";
import { Transaction } from "sequelize";
import { OrderPersistor } from "../../order/data/persistor";

export class InvoiceManagement {

    async getInvoices(): Promise<Invoice[]> {
        return new InvoicePersistor().getAll();
    }

    async InvoiceById(id: string): Promise<Invoice> {
        return new Promise(async (res, rej) => {
            try {
                const response = await new InvoicePersistor().getById(id);
                if (!response) {
                    return rej(new ApiError("Invoice not found", StatusCodes.NOT_FOUND))
                }
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async invoiceByOrderId(orderId: string): Promise<Invoice> {
        return new Promise(async (res, rej) => {
            try {
                const order = await new OrderPersistor().getById(orderId);
                if (!order) {
                    return rej(new ApiError('Order not found', StatusCodes.NOT_FOUND))
                }
                const response = await new InvoicePersistor().getByOrderId(orderId);
                if (!response) {
                    return rej(new ApiError('Invoice not found', StatusCodes.NOT_FOUND))
                }
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async createInvoice(payload: Invoice, transaction?: Transaction): Promise<Invoice> {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorBody(payload);
                if (err?.length) {
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const response = await new InvoicePersistor().create(payload, transaction)
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    validatorBody(invoice: Invoice) {
        const missingAttributes = []
        if (!invoice.invoiceNo) {
            missingAttributes.push("invoiceNo")
        }
        if (!invoice.productId) {
            missingAttributes.push("productId")
        }
        if (!invoice.createdBy) {
            missingAttributes.push("createdBy")
        }
        if (!(invoice as any).orderId) {
            missingAttributes.push("orderId")
        }
        return missingAttributes
    }
}
