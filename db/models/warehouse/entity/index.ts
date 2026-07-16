import { Employee } from "../../employee/entity";
import { Location } from "../../location/entity";
import { User } from "../../user/entity";

export class Warehouse {
    id?: string;
    name: string;
    location: Location;
    status: string;
    storageCapacity: number;
    storageAvailable: number;
    storageOccupied: number;
    supervisor?: Employee;
    contactNo?: string;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(
        name: string,
        location: Location,
        status: string,
        storageCapacity: number,
        storageAvailable: number,
        storageOccupied: number,
        contactNo: string,
        supervisor: Employee,
        id?: string
    ) {
        this.id = id;
        this.name = name;
        this.location = location;
        this.status = status;
        this.storageCapacity = storageCapacity;
        this.storageAvailable = storageAvailable;
        this.storageOccupied = storageOccupied;
        this.contactNo = contactNo;
        this.supervisor = supervisor
    }
}
