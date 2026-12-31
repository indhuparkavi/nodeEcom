import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { Payment, PaymentStatus } from "../entity";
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

    async createPayment(payload: Partial<Payment>, transaction?: Transaction): Promise<Payment> {
        return new Promise(async (res, rej) => {
            try {
                const normalizedPayload = this.normalizePayload(payload);
                const err = this.validatorBody(normalizedPayload);
                if (err?.length) {
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const payment = {
                    ...normalizedPayload,
                    status: this.deriveStatus(normalizedPayload),
                } as Payment;
                const response = await new PaymentPersistor().create(payment, transaction)
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async updatePayment(id: string, payload: Partial<Payment>): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const persistor = new PaymentPersistor();
                const existing = await persistor.getById(id);
                if (!existing) {
                    return rej(new ApiError("Payment not found", StatusCodes.NOT_FOUND))
                }
                const normalizedPayload = this.normalizePayload({
                    ...payload,
                    paymentMethod: payload.paymentMethod !== undefined ? payload.paymentMethod : existing.paymentMethod,
                    transactionId: payload.transactionId !== undefined ? payload.transactionId : existing.transactionId,
                });
                const err = this.validatorBody(normalizedPayload, false);
                if (err.length) {
                    return rej(new ApiError(`Bad Request, invalid attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const response = await persistor.update(id, {
                    ...normalizedPayload,
                    status: this.deriveStatus(normalizedPayload),
                });
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    validatorBody(payload: Partial<Payment>, requireInvoice = true) {
        const missingAttributes: string[] = [];
        if (requireInvoice && !(payload.invoice?.id || payload.invoiceId)) {
            missingAttributes.push("invoice id");
        }
        const paymentMethod = payload.paymentMethod?.trim();
        if (!paymentMethod) {
            missingAttributes.push("payment method");
        } else if (paymentMethod.toLowerCase() !== "cash" && !payload.transactionId?.trim()) {
            missingAttributes.push("transaction id");
        }
        return missingAttributes;
    }

    private normalizePayload<T extends Partial<Payment>>(payload: T): T {
        const paymentMethod = payload.paymentMethod?.trim();
        const transactionId = payload.transactionId?.trim();
        const invoiceId = payload.invoiceId || payload.invoice?.id;
        return {
            ...payload,
            ...(invoiceId ? { invoiceId, invoice: { id: invoiceId } as any } : {}),
            paymentMethod,
            transactionId: transactionId || null,
        };
    }

    private deriveStatus(payload: Partial<Payment>): PaymentStatus {
        return payload.transactionId?.trim() ? "paid" : "unpaid";
    }
}
