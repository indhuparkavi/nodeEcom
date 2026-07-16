import { UnitLocation } from "../../unitLocation/entity";

export class Unit {
    id?: string;
    name: string;
    unitLocation: UnitLocation;
    storageCapacity?: number;
    storageAvailable?: number;
    storageOccupied?: number;
    warehouseId: string;
    status: "Active" | "InActive" | "Maintence" | "Full" | "Reserved";
    createdAt?: Date;
    updatedAt?: Date;

    constructor(
        name: string,
        unitLocation: UnitLocation,
        warehouseId: string,
        storageCapacity: number,
        status: "Active" | "InActive" | "Maintence" | "Full" | "Reserved",
        storageAvailable?: number,
        id?: string
    ) {
        this.id = id;
        this.name = name;
        this.unitLocation = unitLocation;
        this.storageCapacity = storageCapacity;
        this.storageAvailable = storageAvailable;
        this.warehouseId = warehouseId;
        this.status = status;
    }
}
