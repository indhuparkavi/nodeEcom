export class Employee {
    id?: string;
    name: string;
    contact: string;
    roleId: string;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(name: string, contact: string, roleId: string, id?: string) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.roleId = roleId;
    }
}
