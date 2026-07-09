"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Waste = void 0;
class Waste {
    constructor(wasteType, quantity, cost, productId, unitId, ledgerId, locationId, id) {
        this.id = id;
        this.wasteType = wasteType;
        this.quantity = quantity;
        this.cost = cost;
        this.productId = productId;
        this.unitId = unitId;
        this.ledgerId = ledgerId;
        this.locationId = locationId;
    }
}
exports.Waste = Waste;
//# sourceMappingURL=index.js.map