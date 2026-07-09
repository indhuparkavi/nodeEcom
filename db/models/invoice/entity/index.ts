import { Ledger } from "../../ledger/entity";
import { Location } from "../../location/entity";
import { Order } from "../../order/entity";
import { Product } from "../../product/entity";
import { User } from "../../user/entity";

export class Invoice {
    id?: string;
    invoiceNo: string;
    product: Product;
    order: Order;
    quantity: number;
    location?: Location;
    expiredDate?: string;
    ledger?: Ledger;
    user: User;
    createdAt?: Date;
    updatedAt?: Date;
    constructor(invoiceNo: string, order: Order, user: User, product: Product, quantity: number) {
        this.invoiceNo = invoiceNo;
        this.order = order;
        this.user = user;
        this.product = product;
        this.quantity = quantity;
    }
}
