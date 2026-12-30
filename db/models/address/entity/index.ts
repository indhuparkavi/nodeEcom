import { User } from "../../user/entity";

export class Address {
    id?: string;
    addressType?: "HOME" | "WORK" | "OTHER";
    street: string;
    city: string;
    state: string;
    country: string;
    zip: string;
    default?: boolean;
    isDefault?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
    constructor(street: string, state: string, city: string, country: string, zip: string) {
        this.city = city;
        this.street = street;
        this.state = state;
        this.country = country;
        this.zip = zip;
    }
}