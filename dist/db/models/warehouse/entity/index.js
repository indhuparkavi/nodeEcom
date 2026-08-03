"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Warehouse = void 0;
class Warehouse {
    constructor(name, location, status, storageCapacity, storageAvailable, storageOccupied, contactNo, supervisor, id) {
        this.id = id;
        this.name = name;
        this.location = location;
        this.status = status;
        this.storageCapacity = storageCapacity;
        this.storageAvailable = storageAvailable;
        this.storageOccupied = storageOccupied;
        this.contactNo = contactNo;
        this.supervisor = supervisor;
    }
}
exports.Warehouse = Warehouse;
//# sourceMappingURL=index.js.map