import { Employee } from "../../employee/entity";
import { Ledger } from "../../ledger/entity";
import { Location } from "../../location/entity";
import { Product } from "../../product/entity";

export class Waste {
    id?: string;
    wasteType: string;
    quantity: number;
    cost: number;
    product: Product;
    location: Location;
    ledger: Ledger;
    supervisor: Employee;
    default?: boolean;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(
        wasteType: string,
        quantity: number,
        cost: number,
        product: Product,
        location: Location,
        ledger: Ledger,
        supervisor: Employee,
        id?: string
    ) {
        this.id = id;
        this.wasteType = wasteType;
        this.quantity = quantity;
        this.cost = cost;
        this.supervisor = supervisor;
        this.product = product;
        this.location = location;
        this.ledger = ledger;
    }
}


