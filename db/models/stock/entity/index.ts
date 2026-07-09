export class Stock {
    id?: string;
    quantityTotal: number;
    quantityAvailable: number;
    quantityReserved?: number;
    quantityOrdered?: number;
    productId: string;
    locationId: string;
    status: string;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(
        quantityTotal: number,
        quantityAvailable: number,
        quantityReserved: number,
        quantityOrdered: number,
        productId: string,
        locationId: string,
        status: string,
        id?: string
    ) {
        this.id = id;
        this.quantityTotal = quantityTotal;
        this.quantityAvailable = quantityAvailable;
        this.quantityReserved = quantityReserved;
        this.quantityOrdered = quantityOrdered;
        this.productId = productId;
        this.locationId = locationId;
        this.status = status;
    }
}
