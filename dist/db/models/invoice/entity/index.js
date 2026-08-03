"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Invoice = void 0;
class Invoice {
    constructor(invoiceNo, order, createdBy, product, quantity, productId) {
        this.invoiceNo = invoiceNo;
        this.order = order;
        this.createdBy = createdBy;
        this.product = product;
        this.quantity = quantity;
        this.productId = productId;
    }
}
exports.Invoice = Invoice;
//# sourceMappingURL=index.js.map