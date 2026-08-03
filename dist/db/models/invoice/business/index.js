"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoiceManagement = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const persistor_1 = require("../data/persistor");
const persistor_2 = require("../../order/data/persistor");
class InvoiceManagement {
    async InvoiceById(id) {
        return new Promise(async (res, rej) => {
            try {
                const response = await new persistor_1.InvoicePersistor().getById(id);
                if (!response) {
                    return rej(new entitys_1.default("Invoice not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(response);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async invoiceByOrderId(orderId) {
        return new Promise(async (res, rej) => {
            try {
                const order = await new persistor_2.OrderPersistor().getById(orderId);
                if (!order) {
                    return rej(new entitys_1.default('Order not found', http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                const response = await new persistor_1.InvoicePersistor().getByOrderId(orderId);
                res(response);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async createInvoice(payload, transaction) {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorBody(payload);
                if (err?.length) {
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const response = await new persistor_1.InvoicePersistor().create(payload, transaction);
                res(response);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    validatorBody(invoice) {
        const missingAttributes = [];
        if (!invoice.invoiceNo) {
            missingAttributes.push("invoiceNo");
        }
        if (!invoice.productId) {
            missingAttributes.push("productId");
        }
        if (!invoice.createdBy) {
            missingAttributes.push("createdBy");
        }
        return missingAttributes;
    }
}
exports.InvoiceManagement = InvoiceManagement;
//# sourceMappingURL=index.js.map