"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Warehouse = void 0;
class Warehouse {
    constructor(name, location, status, storageCapacity, storageAvailable, contactNo, supervisorId, id) {
        this.id = id;
        this.name = name;
        this.location = location;
        this.status = status;
        this.storageCapacity = storageCapacity;
        this.storageAvailable = storageAvailable;
        this.contactNo = contactNo;
        this.supervisorId = supervisorId;
    }
}
exports.Warehouse = Warehouse;
//# sourceMappingURL=index.js.map