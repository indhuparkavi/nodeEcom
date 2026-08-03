"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
class Order {
    constructor(orderedBy, orderType, orderNo, quantity, price, status, orderedDate, customer) {
        this.orderNo = orderNo;
        this.quantity = quantity;
        this.price = price;
        this.orderedDate = orderedDate;
        this.status = status;
        this.customer = customer;
        this.orderedBy = orderedBy;
        this.orderType = orderType;
    }
}
exports.Order = Order;
//# sourceMappingURL=index.js.map