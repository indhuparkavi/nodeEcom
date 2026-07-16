import { Address } from "../../address/entity";
import { Profile } from "../../profile/entity";
import { Role } from "../../role/entity";

export class Employee {
    id?: string;
    name: string;
    contact: string;
    role: Role;
    profile?: Profile;
    address?: Address
    createdAt?: Date;
    updatedAt?: Date;

    constructor(name: string, contact: string, role: Role, id?: string) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.role = role;
    }
}
