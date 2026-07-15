import { Address } from "../../address/entity";
import { Shop } from "../../shop/entity";
import { Unit } from "../../unit/entity";

export class Location {
    id?: string;
    name: string;
    locationType: 'UNIT' | 'SHOP';
    address: Address;
    locationInfo?: Unit | Shop;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(name: string, locationType: 'UNIT' | 'SHOP', address: Address, id?: string) {
        this.id = id;
        this.name = name;
        this.locationType = locationType;
        this.address = address;
    }
}
