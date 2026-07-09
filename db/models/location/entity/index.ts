import { Address } from "../../address/entity";

export class Location {
    id?: string;
    locationName: string;
    locationType: 'WAREHOUSE' | 'SHOP';
    address: Address;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(locationName: string, locationType: 'WAREHOUSE' | 'SHOP', address: Address, id?: string) {
        this.id = id;
        this.locationName = locationName;
        this.locationType = locationType;
        this.address = address;
    }
}
