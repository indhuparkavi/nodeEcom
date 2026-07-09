export class Ledger {
    id?: string;
    productId: string;
    quantity: number;
    price: number;
    uom: string;
    orderNo?: string;
    serialNumber?: string;
    expiredDate?: Date;
    deliveredDate?: Date;
    createdBy?: string;
    description?: string;
    locationId?: string;
    type?: string;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(productId: string, quantity: number, price: number, uom: string, id?: string) {
        this.id = id;
        this.productId = productId;
        this.quantity = quantity;
        this.price = price;
        this.uom = uom;
    }
}
