import { Address } from "../../address/entity";
import { Shop } from "../../shop/entity";
import { Unit } from "../../unit/entity";

export class Location {
    id?: string;
    name: string;
    locationType: 'WarehouseUnit' | 'Shop' | 'Seller';
    address: Address;
    locationInfo?: Unit | Shop;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(name: string, locationType: 'WarehouseUnit' | 'Shop' | 'Seller', address: Address, id?: string) {
        this.id = id;
        this.name = name;
        this.locationType = locationType;
        this.address = address;
    }
}
