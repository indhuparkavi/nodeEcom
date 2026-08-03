import { User } from "../../user/entity";

export class Order {
    id?: string;
    orderNo?: string;
    customer?: User;
    quantity: number;
    status: "Pending" | "cancelled" | "Completed";
    price: number;
    orderedDate: Date;
    updatedAt?: Date;
    orderedBy: string;
    orderType: 'Purchase' | 'Transfer' | 'Sales';
    supplierName?: string;
    fromLocationId?: string;
    toLocationId?: string;
    constructor(orderedBy: string, orderType: 'Purchase' | 'Transfer' | 'Sales', orderNo: string, quantity: number, price: number, status: "Pending" | "cancelled" | "Completed", orderedDate: Date, customer: User) {
        this.orderNo = orderNo;
        this.quantity = quantity;
        this.price = price;
        this.orderedDate = orderedDate;
        this.status = status;
        this.customer = customer;
        this.orderedBy = orderedBy;
        this.orderType = orderType;
    }
}