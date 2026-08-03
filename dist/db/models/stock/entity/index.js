"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stock = void 0;
class Stock {
    constructor(quantityTotal, quantityAvailable, quantityReserved, quantityOrdered, productId, locationId, status, id) {
        this.id = id;
        this.quantityTotal = quantityTotal;
        this.quantityAvailable = quantityAvailable;
        this.quantityReserved = quantityReserved;
        this.quantityOrdered = quantityOrdered;
        this.productId = productId;
        this.locationId = locationId;
        this.status = status;
    }
}
exports.Stock = Stock;
//# sourceMappingURL=index.js.map