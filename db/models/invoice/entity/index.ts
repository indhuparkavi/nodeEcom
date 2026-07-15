import { Employee } from "../../employee/entity";
import { Ledger } from "../../ledger/entity";
import { Location } from "../../location/entity";
import { Order } from "../../order/entity";
import { Product } from "../../product/entity";
import { User } from "../../user/entity";

export class Invoice {
    id?: string;
    invoiceNo: string;
    product: Product;
    order?: Order;
    quantity: number;
    location?: Location;
    expiredDate?: string;
    ledger?: Ledger;
    createdAt?: Date;
    updatedAt?: Date;
    createdBy: string;
    creatorType: "User" | "Employee";;
    productId: string;

    constructor(invoiceNo: string, order: Order, createdBy: string, product: Product, quantity: number, creatorType: "User" | "Employee", productId: string) {
        this.invoiceNo = invoiceNo;
        this.order = order;
        this.createdBy = createdBy;
        this.product = product;
        this.quantity = quantity;
        this.creatorType = creatorType;
        this.productId = productId;
    }
}
