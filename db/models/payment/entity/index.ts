import { Invoice } from "../../invoice/entity";

export type PaymentStatus =
    | "unpaid"
    | "pending"
    | "paid"
    | "failed"
    | "refunded";

export class Payment {
    id?: string;
    status: PaymentStatus;
    invoice: Invoice;
    invoiceId?: string;
    paymentMethod?: string | null;
    transactionId?: string | null;
    createdAt?: Date;
    updatedAt?: Date;
    constructor(status: PaymentStatus, invoice: Invoice) {
        this.status = status;
        this.invoice = invoice;
    }
}