export class Unit {
    id?: string;
    name: string;
    storageType: string[];
    aisle?: string;
    shelf?: string;
    storageCapacity?: number;
    storageAvailable?: number;
    warehouseId?: string;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(
        name: string,
        storageType: string[],
        aisle?: string,
        shelf?: string,
        storageCapacity?: number,
        storageAvailable?: number,
        warehouseId?: string,
        id?: string
    ) {
        this.id = id;
        this.name = name;
        this.storageType = storageType;
        this.aisle = aisle;
        this.shelf = shelf;
        this.storageCapacity = storageCapacity;
        this.storageAvailable = storageAvailable;
        this.warehouseId = warehouseId;
    }
}
