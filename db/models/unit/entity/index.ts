import { UnitLocation } from "../../unitLocation/entity";

export class Unit {
    id?: string;
    name: string;
    storageType: string[];
    unitLocation: UnitLocation;
    storageCapacity?: number;
    storageAvailable?: number;
    warehouseId: string;
    status: "Active" | "InActive" | "Maintence";
    createdAt?: Date;
    updatedAt?: Date;

    constructor(
        name: string,
        storageType: string[],
        unitLocation: UnitLocation,
        warehouseId: string,
        storageCapacity: number,
        status: "Active" | "InActive" | "Maintence",
        storageAvailable?: number,
        id?: string
    ) {
        this.id = id;
        this.name = name;
        this.storageType = storageType;
        this.unitLocation = unitLocation;
        this.storageCapacity = storageCapacity;
        this.storageAvailable = storageAvailable;
        this.warehouseId = warehouseId;
        this.status = status;
    }
}
