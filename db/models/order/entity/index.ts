import { User } from "../../user/entity";

export type OrderStatus =
    | "Draft" | "draft"
    | "Pending" | "pending"
    | "Pending Payment" | "pending_payment"
    | "Pending Confirmation" | "pending_confirmation"
    | "Approved" | "approved"
    | "Paid" | "paid"
    | "Failed" | "failed"
    | "Confirmed" | "confirmed"
    | "Processing" | "processing"
    | "Reserved" | "reserved"
    | "In Transit" | "in_transit"
    | "Shipped" | "shipped"
    | "Partially Received" | "partially_received"
    | "Received" | "received"
    | "Delivered" | "delivered"
    | "Completed" | "completed"
    | "Billing" | "billing"
    | "Cancelled" | "cancelled";

export class Order {
    id?: string;
    orderNo?: string;
    customer?: User;
    quantity: number;
    status: OrderStatus;
    price: number;
    orderedDate: Date;
    updatedAt?: Date;
    orderedBy: string;
    orderType: 'Purchase' | 'Transfer' | 'Sales' | 'Warehouse' | 'Shop' | 'Ecommerce';
    supplierName?: string;
    productId?: string;
    fromLocationId?: string;
    toLocationId?: string;
    paymentMethod?: string;
    transactionId?: string;
    constructor(orderedBy: string, orderType: 'Purchase' | 'Transfer' | 'Sales' | 'Warehouse' | 'Shop' | 'Ecommerce', orderNo: string, quantity: number, price: number, status: OrderStatus, orderedDate: Date, customer: User) {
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