import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { Order } from "../entity";
import { OrderPersistor } from "../data/persistor";
import { UserPersistor } from "../../user/data/persistor";
import { sequelize } from "../../../connection";
import { InvoiceManagement } from "../../invoice/business";
import { PaymentManagement } from "../../payment/business";
import { LedgerManagement } from "../../ledger/business";
import { DeliveryManagement } from "../../delivery/business";
import { StockManagement } from "../../stock/business";

export class OrderManagement {

    async orderById(id: string): Promise<Order> {
        return new Promise(async (res, rej) => {
            try {
                const response = await new OrderPersistor().getById(id);
                if (!response) {
                    return rej(new ApiError("Order not found", StatusCodes.NOT_FOUND))
                }
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async ordersForUser(userId: string): Promise<Order[]> {
        return new Promise(async (res, rej) => {
            try {
                const user = await new UserPersistor().getById(userId);
                if (!user) {
                    return rej(new ApiError('User not found', StatusCodes.NOT_FOUND))
                }
                const response = await new OrderPersistor().getByUserId(userId);
                res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async createOrder(payload: Order): Promise<Order> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const err = this.validatorBody(payload);
                if (err?.length) {
                    await transaction.rollback();
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const normalizedPayload = this.normalizePayload(payload);
                const response = await new OrderPersistor().create(normalizedPayload as any, transaction);
                await transaction.commit();
                res(response);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    async updateOrder(id: string, payload: Order): Promise<string> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const existing = await new OrderPersistor().getById(id);
                if (!existing) {
                    await transaction.rollback();
                    return rej(new ApiError("Order not found", StatusCodes.NOT_FOUND))
                }
                const nextStatus = (payload as any).status || existing.status;
                const allowed = this.isTransitionAllowed(existing.status, nextStatus, (existing as any).orderType);
                if (!allowed) {
                    await transaction.rollback();
                    return rej(new ApiError(`Invalid status transition from ${existing.status} to ${nextStatus}`, StatusCodes.BAD_REQUEST))
                }
                const updatedPayload = {
                    ...(existing as any),
                    ...(payload as any),
                    status: nextStatus,
                    orderNo: (payload as any).orderNo || (existing as any).orderNo,
                } as any;
                await new OrderPersistor().update(id, updatedPayload, transaction);

                await this.applyOrderWorkflow(updatedPayload, transaction);

                await transaction.commit();
                res(id);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    private async applyOrderWorkflow(order: any, transaction: any): Promise<void> {
        const status = order.status;
        const orderType = order.orderType || 'Sales';
        const quantity = Number(order.quantity || 0);
        const locationId = order.locationId || order.fromLocationId || order.toLocationId;
        const productId = order.productId;

        if (status === 'Confirmed' || status === 'Reserved') {
            if (productId && locationId && quantity > 0) {
                await new StockManagement().reserveStock(productId, locationId, quantity, transaction);
            }
            if (orderType === 'Sales' || orderType === 'Warehouse') {
                await new InvoiceManagement().createInvoice({
                    invoiceNo: `INV-${Date.now()}`,
                    orderId: order.id,
                    productId,
                    quantity,
                    createdBy: order.orderedBy,
                    locationId,
                } as any, transaction);
            }
            if (orderType === 'Sales' && productId && locationId) {
                await new LedgerManagement().createLedger({
                    productId,
                    quantity,
                    price: Number(order.price || 0),
                    uom: 'pcs',
                    orderNo: order.orderNo,
                    description: `Order confirmed for ${order.orderNo}`,
                    locationId,
                    type: 'ORDER_CONFIRMATION',
                    createdBy: order.orderedBy,
                } as any, transaction);
            }
        }

        if (status === 'Billing' || status === 'Paid') {
            if (orderType === 'Sales' || orderType === 'Shop' || orderType === 'Ecommerce') {
                await new InvoiceManagement().createInvoice({
                    invoiceNo: `INV-${Date.now()}`,
                    orderId: order.id,
                    productId,
                    quantity,
                    createdBy: order.orderedBy,
                    locationId,
                } as any, transaction);
                await new PaymentManagement().createPayment({
                    status: 'Paid',
                    invoice: { id: order.id },
                } as any, transaction);
            }
        }

        if (status === 'Packed' || status === 'Shipped' || status === 'Dispatched') {
            if (productId && locationId && quantity > 0) {
                await new StockManagement().deductStock(productId, locationId, quantity, transaction);
            }
            await new DeliveryManagement().createDelivery({
                estimatedDate: new Date(),
                deliveriedDate: new Date(),
                status: status === 'Packed' ? 'Packing' : (status === 'Dispatched' ? 'Dispatched' : 'In Transit'),
                order: { id: order.id },
                trackingId: `TRK-${Date.now()}`,
            } as any, transaction);
        }

        if (status === 'Delivered' || status === 'Completed') {
            if (productId && locationId && quantity > 0) {
                await new StockManagement().deductStock(productId, locationId, quantity, transaction);
            }
            await new LedgerManagement().createLedger({
                productId,
                quantity,
                price: Number(order.price || 0),
                uom: 'pcs',
                orderNo: order.orderNo,
                description: `Order completed for ${order.orderNo}`,
                locationId,
                type: 'ORDER_COMPLETED',
                createdBy: order.orderedBy,
            } as any, transaction);
        }
    }

    private isTransitionAllowed(currentStatus: string | undefined, nextStatus: string | undefined, orderType?: string): boolean {
        const warehouseFlow = ['Draft', 'Confirmed', 'Reserved', 'Packed', 'Dispatched', 'Delivered', 'Completed'];
        const shopFlow = ['Draft', 'Confirmed', 'Billing', 'Paid', 'Completed'];
        const ecommerceFlow = ['Cart', 'Checkout', 'Payment', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Completed'];
        const allowedFlows = orderType === 'Shop' ? shopFlow : orderType === 'Ecommerce' ? ecommerceFlow : warehouseFlow;
        const currentIndex = allowedFlows.indexOf(currentStatus || 'Draft');
        const nextIndex = allowedFlows.indexOf(nextStatus || 'Draft');
        if (currentIndex === -1 || nextIndex === -1) {
            return false;
        }
        return nextIndex >= currentIndex;
    }

    private normalizePayload(payload: any): any {
        const customerId = payload.orderedBy || payload.customerId || payload.user?.id || payload.createdBy;
        return {
            ...payload,
            orderNo: payload.orderNo || `ORD-${Date.now()}`,
            orderedBy: customerId,
            createdBy: customerId,
            status: payload.status || 'Draft',
            orderType: payload.orderType || 'Sales',
            quantity: payload.quantity || 1,
            price: payload.price || 0,
        };
    }

    validatorBody(address: Order) {
        const missingAttributes = []
        if (!address.quantity) {
            missingAttributes.push("quantity")
        }
        if (!address.price) {
            missingAttributes.push("price")
        }
        if (!(address as any).orderedBy && !(address as any).user?.id && !(address as any).createdBy) {
            missingAttributes.push("orderedBy")
        }
        return missingAttributes
    }
}

