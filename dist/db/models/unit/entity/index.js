"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Unit = void 0;
class Unit {
    constructor(name, warehouseId, storageCapacity, status, storageAvailable, id) {
        this.id = id;
        this.name = name;
        this.storageCapacity = storageCapacity;
        this.storageAvailable = storageAvailable;
        this.warehouseId = warehouseId;
        this.status = status;
    }
}
exports.Unit = Unit;
//# sourceMappingURL=index.js.map