"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Waste = void 0;
class Waste {
    constructor(wasteType, quantity, cost, product, location, ledger, supervisor, id) {
        this.id = id;
        this.wasteType = wasteType;
        this.quantity = quantity;
        this.cost = cost;
        this.supervisor = supervisor;
        this.product = product;
        this.location = location;
        this.ledger = ledger;
    }
}
exports.Waste = Waste;
//# sourceMappingURL=index.js.map