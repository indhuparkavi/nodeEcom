export class Shop {
    id?: string;
    locationId: string;
    contactNo: string;
    supervisorId?: string;
    name: string;
    status: string;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(locationId: string, contactNo: string, name: string, status: string, supervisorId?: string, id?: string) {
        this.id = id;
        this.locationId = locationId;
        this.contactNo = contactNo;
        this.supervisorId = supervisorId;
        this.name = name;
        this.status = status;
    }
}
