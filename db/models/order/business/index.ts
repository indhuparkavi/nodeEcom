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
import { InvoicePersistor } from "../../invoice/data/persistor";
import { DeliveryPersistor } from "../../delivery/data/persistor";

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
                const nextStatus = this.normalizeStatus((payload as any).status || existing.status);
                const allowed = this.isTransitionAllowed(existing.status, nextStatus, (existing as any).orderType);
                if (!allowed) {
                    await transaction.rollback();
                    return rej(new ApiError(`Invalid status transition from ${existing.status} to ${nextStatus}`, StatusCodes.BAD_REQUEST))
                }
                const updatedPayload = {
                    ...(existing as any),
                    ...(payload as any),
                    id,
                    status: nextStatus,
                    orderNo: (existing as any).orderNo,
                } as any;
                await new OrderPersistor().update(id, updatedPayload, transaction);

                await this.applyOrderWorkflow(updatedPayload, existing.status, transaction);

                await transaction.commit();
                res(id);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    private async applyOrderWorkflow(order: any, previousStatus: string, transaction: any): Promise<void> {
        const status = this.normalizeStatus(order.status);
        if (status === this.normalizeStatus(previousStatus)) return;

        const orderType = order.orderType || 'Sales';
        const quantity = Number(order.quantity || 0);
        const productId = order.productId;
        const fromLocationId = order.fromLocationId;
        const toLocationId = order.toLocationId;
        const locationId = order.locationId || (orderType === 'Transfer' ? fromLocationId : (toLocationId || fromLocationId));

        if (status === 'Approved' && orderType === 'Transfer' && productId && fromLocationId && quantity > 0) {
            await new StockManagement().reserveStock(productId, fromLocationId, quantity, transaction);
        }

        if (status === 'Confirmed') {
            if ((orderType === 'Sales' || orderType === 'Shop' || orderType === 'Ecommerce') && productId && locationId && quantity > 0) {
                await new StockManagement().reserveStock(productId, locationId, quantity, transaction);
            }

            if (orderType === 'Sales' || orderType === 'Warehouse' || orderType === 'Shop' || orderType === 'Ecommerce' || orderType === 'Purchase') {
                let invoice = await new InvoicePersistor().getByOrderId(order.id);
                if (!invoice && productId) {
                    invoice = await new InvoiceManagement().createInvoice({
                        invoiceNo: `INV-${Date.now()}`,
                        orderId: order.id,
                        productId,
                        quantity,
                        createdBy: order.orderedBy,
                        locationId,
                    } as any, transaction);
                }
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
            if (orderType === 'Sales' || orderType === 'Shop' || orderType === 'Ecommerce' || orderType === 'Purchase') {
                let invoice = await new InvoicePersistor().getByOrderId(order.id);
                if (!invoice && productId) {
                    invoice = await new InvoiceManagement().createInvoice({
                        invoiceNo: `INV-${Date.now()}`,
                        orderId: order.id,
                        productId,
                        quantity,
                        createdBy: order.orderedBy,
                        locationId,
                    } as any, transaction);
                }
                if (status === 'Paid' && invoice?.id) {
                    await new PaymentManagement().createPayment({
                        status: 'paid',
                        paymentMethod: order.paymentMethod,
                        transactionId: order.transactionId,
                        invoice: { id: invoice.id },
                    } as any, transaction);
                }
            }
        }

        if (status === 'In Transit' || status === 'Shipped') {
            const dispatchLocationId = orderType === 'Transfer' ? fromLocationId : locationId;
            if (productId && dispatchLocationId && quantity > 0) {
                await new StockManagement().deductStock(productId, dispatchLocationId, quantity, transaction);
            }
            const existingDelivery = orderType === 'Transfer'
                ? []
                : await new DeliveryPersistor().getByOrderId(order.id);
            if (orderType !== 'Transfer' && !existingDelivery?.length) {
                await new DeliveryManagement().createDelivery({
                    estimatedDate: new Date(),
                    deliveriedDate: new Date(),
                    status: status === 'In Transit' ? 'In Transit' : 'Shipped',
                    order: { id: order.id },
                    trackingId: `TRK-${Date.now()}`,
                } as any, transaction);
            }
        }

        if (status === 'Delivered' || status === 'Received') {
            if (status === 'Delivered' && (orderType === 'Sales' || orderType === 'Shop' || orderType === 'Ecommerce')) {
                const existingDelivery = await new DeliveryPersistor().getByOrderId(order.id);
                if (existingDelivery?.length) {
                    await new DeliveryPersistor().update(existingDelivery[0].id!, {
                        status: 'Delivered',
                        deliveriedDate: new Date(),
                    } as any, transaction);
                }
            }
            if (orderType === 'Transfer' && productId && toLocationId && quantity > 0) {
                await new StockManagement().addStock(productId, toLocationId, quantity, transaction);
            }
            if (orderType === 'Purchase' && productId && toLocationId && quantity > 0) {
                await new StockManagement().addStock(productId, toLocationId, quantity, transaction);
            }
            if (!['Packed', 'Shipped', 'Dispatched'].includes(previousStatus) && orderType !== 'Transfer' && orderType !== 'Purchase' && productId && locationId && quantity > 0) {
                await new StockManagement().deductStock(productId, locationId, quantity, transaction);
            }
        }

        if (status === 'Completed' && productId && locationId) {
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

    private normalizeStatus(status: string | undefined): string {
        const value = (status || '').trim().replace(/[_-]+/g, ' ').toLowerCase();
        const aliases: Record<string, string> = {
            draft: 'Draft',
            pending: 'Pending',
            'pending payment': 'Pending Payment',
            'pending confirmation': 'Pending Confirmation',
            approved: 'Approved',
            paid: 'Paid',
            failed: 'Failed',
            confirmed: 'Confirmed',
            processing: 'Processing',
            packed: 'Processing',
            reserved: 'Reserved',
            'in transit': 'In Transit',
            dispatched: 'Shipped',
            shipped: 'Shipped',
            delivered: 'Delivered',
            'partially received': 'Partially Received',
            received: 'Received',
            completed: 'Completed',
            billing: 'Billing',
            cancelled: 'Cancelled',
            cancel: 'Cancelled',
        };
        return aliases[value] || status || 'Draft';
    }

    private isTransitionAllowed(currentStatus: string | undefined, nextStatus: string | undefined, orderType?: string): boolean {
        const current = this.normalizeStatus(currentStatus);
        const next = this.normalizeStatus(nextStatus);

        if (current === next) return true;
        if (next === 'Cancelled') return current !== 'Completed' && current !== 'Cancelled';

        const type = orderType || 'Sales';
        let lifecycle: string[];

        if (type === 'Purchase') {
            lifecycle = ['Draft', 'Pending', 'Confirmed', 'Billing', 'Paid', 'Processing', 'Delivered', 'Completed'];
            if (current === 'Confirmed' && ['Billing', 'Paid', 'Processing'].includes(next)) return true;
            if (current === 'Billing' && next === 'Paid') return true;
            if (current === 'Paid' && next === 'Processing') return true;
        } else if (type === 'Transfer') {
            lifecycle = ['Draft', 'Pending', 'Approved', 'In Transit', 'Partially Received', 'Received', 'Completed'];
            if (current === 'Approved' && next === 'In Transit') return true;
            if (current === 'In Transit' && ['Partially Received', 'Received'].includes(next)) return true;
        } else {
            lifecycle = ['Pending Payment', 'Pending Confirmation', 'Paid', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Completed'];
        }

        // Sales workflows may still encounter a legacy Draft/Pending lifecycle.
        if (type !== 'Purchase' && type !== 'Transfer') {
            if (['Pending Payment', 'Pending Confirmation'].includes(current) && ['Paid', 'Failed', 'Confirmed'].includes(next)) return true;
            if (current === 'Paid' && next === 'Confirmed') return true;
            if (current === 'Confirmed' && next === 'Paid') return true;
            lifecycle = ['Draft', 'Pending', 'Pending Payment', 'Pending Confirmation', 'Paid', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Completed'];
        }

        const currentIndex = lifecycle.indexOf(current);
        const nextIndex = lifecycle.indexOf(next);
        if (currentIndex === -1 || nextIndex === -1) return false;
        return nextIndex === currentIndex + 1;
    }

    private normalizePayload(payload: any): any {
        const customerId = payload.orderedBy || payload.customerId || payload.user?.id || payload.createdBy;
        const orderType = payload.orderType || 'Sales';
        const defaultStatus = orderType === 'Purchase' || orderType === 'Transfer'
            ? 'Draft'
            : 'Pending Payment';
        return {
            ...payload,
            orderedBy: customerId,
            createdBy: customerId,
            status: this.normalizeStatus(payload.status || defaultStatus),
            orderType,
            quantity: payload.quantity || 1,
            price: payload.price || 0,
        };
    }

    validatorBody(address: Order) {
        const missingAttributes = []
        const allowedStatuses = [
            'Draft', 'draft', 'Pending', 'pending', 'Pending Payment', 'pending_payment',
            'Pending Confirmation', 'pending_confirmation', 'Approved', 'approved', 'Paid', 'paid',
            'Failed', 'failed', 'Confirmed', 'confirmed', 'Processing', 'processing',
            'Reserved', 'reserved', 'In Transit', 'in_transit', 'Shipped', 'shipped',
            'Partially Received', 'partially_received', 'Received', 'received',
            'Delivered', 'delivered', 'Completed', 'completed', 'Cancelled', 'cancelled',
            'Billing', 'billing'
        ];
        if (!address.quantity || Number(address.quantity) <= 0) {
            missingAttributes.push("quantity")
        }
        if ((address as any).orderType === 'Sales' || (address as any).orderType === 'Shop' || (address as any).orderType === 'Ecommerce') {
            if (!address.price || Number(address.price) < 0) missingAttributes.push("price")
        }
        if (!(address as any).orderedBy && !(address as any).user?.id && !(address as any).createdBy) {
            missingAttributes.push("orderedBy")
        }
        if (address.status && !allowedStatuses.includes(address.status as any)) {
            missingAttributes.push("valid status")
        }
        // Locations are optional. Workflow actions that require stock movement
        // will run only when the relevant source or destination is provided.
        if (!(address as any).productId) missingAttributes.push("productId")
        return missingAttributes
    }
}
