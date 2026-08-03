"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderManagement = void 0;
const http_status_codes_1 = require("http-status-codes");
const entitys_1 = __importDefault(require("../../common/entitys"));
const persistor_1 = require("../data/persistor");
const persistor_2 = require("../../user/data/persistor");
const connection_1 = require("../../../connection");
const business_1 = require("../../invoice/business");
const business_2 = require("../../payment/business");
const business_3 = require("../../ledger/business");
const business_4 = require("../../delivery/business");
const business_5 = require("../../stock/business");
class OrderManagement {
    async orderById(id) {
        return new Promise(async (res, rej) => {
            try {
                const response = await new persistor_1.OrderPersistor().getById(id);
                if (!response) {
                    return rej(new entitys_1.default("Order not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                res(response);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async ordersForUser(userId) {
        return new Promise(async (res, rej) => {
            try {
                const user = await new persistor_2.UserPersistor().getById(userId);
                if (!user) {
                    return rej(new entitys_1.default('User not found', http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                const response = await new persistor_1.OrderPersistor().getByUserId(userId);
                res(response);
            }
            catch (err) {
                rej(err);
            }
        });
    }
    async createOrder(payload) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const err = this.validatorBody(payload);
                if (err?.length) {
                    await transaction.rollback();
                    return rej(new entitys_1.default(`Bad Request, missing attributes are ${err.join(',')}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const normalizedPayload = this.normalizePayload(payload);
                const response = await new persistor_1.OrderPersistor().create(normalizedPayload, transaction);
                await transaction.commit();
                res(response);
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    async updateOrder(id, payload) {
        return new Promise(async (res, rej) => {
            const transaction = await connection_1.sequelize.transaction();
            try {
                const existing = await new persistor_1.OrderPersistor().getById(id);
                if (!existing) {
                    await transaction.rollback();
                    return rej(new entitys_1.default("Order not found", http_status_codes_1.StatusCodes.NOT_FOUND));
                }
                const nextStatus = payload.status || existing.status;
                const allowed = this.isTransitionAllowed(existing.status, nextStatus, existing.orderType);
                if (!allowed) {
                    await transaction.rollback();
                    return rej(new entitys_1.default(`Invalid status transition from ${existing.status} to ${nextStatus}`, http_status_codes_1.StatusCodes.BAD_REQUEST));
                }
                const updatedPayload = {
                    ...existing,
                    ...payload,
                    status: nextStatus,
                    orderNo: payload.orderNo || existing.orderNo,
                };
                await new persistor_1.OrderPersistor().update(id, updatedPayload, transaction);
                await this.applyOrderWorkflow(updatedPayload, transaction);
                await transaction.commit();
                res(id);
            }
            catch (err) {
                await transaction.rollback();
                rej(err);
            }
        });
    }
    async applyOrderWorkflow(order, transaction) {
        const status = order.status;
        const orderType = order.orderType || 'Sales';
        const quantity = Number(order.quantity || 0);
        const locationId = order.locationId || order.fromLocationId || order.toLocationId;
        const productId = order.productId;
        if (status === 'Confirmed' || status === 'Reserved') {
            if (productId && locationId && quantity > 0) {
                await new business_5.StockManagement().reserveStock(productId, locationId, quantity, transaction);
            }
            if (orderType === 'Sales' || orderType === 'Warehouse') {
                await new business_1.InvoiceManagement().createInvoice({
                    invoiceNo: `INV-${Date.now()}`,
                    orderId: order.id,
                    productId,
                    quantity,
                    createdBy: order.orderedBy,
                    locationId,
                }, transaction);
            }
            if (orderType === 'Sales' && productId && locationId) {
                await new business_3.LedgerManagement().createLedger({
                    productId,
                    quantity,
                    price: Number(order.price || 0),
                    uom: 'pcs',
                    orderNo: order.orderNo,
                    description: `Order confirmed for ${order.orderNo}`,
                    locationId,
                    type: 'ORDER_CONFIRMATION',
                    createdBy: order.orderedBy,
                }, transaction);
            }
        }
        if (status === 'Billing' || status === 'Paid') {
            if (orderType === 'Sales' || orderType === 'Shop' || orderType === 'Ecommerce') {
                await new business_1.InvoiceManagement().createInvoice({
                    invoiceNo: `INV-${Date.now()}`,
                    orderId: order.id,
                    productId,
                    quantity,
                    createdBy: order.orderedBy,
                    locationId,
                }, transaction);
                await new business_2.PaymentManagement().createPayment({
                    status: 'Paid',
                    invoice: { id: order.id },
                }, transaction);
            }
        }
        if (status === 'Packed' || status === 'Shipped' || status === 'Dispatched') {
            if (productId && locationId && quantity > 0) {
                await new business_5.StockManagement().deductStock(productId, locationId, quantity, transaction);
            }
            await new business_4.DeliveryManagement().createDelivery({
                estimatedDate: new Date(),
                deliveriedDate: new Date(),
                status: status === 'Packed' ? 'Packing' : (status === 'Dispatched' ? 'Dispatched' : 'In Transit'),
                order: { id: order.id },
                trackingId: `TRK-${Date.now()}`,
            }, transaction);
        }
        if (status === 'Delivered' || status === 'Completed') {
            if (productId && locationId && quantity > 0) {
                await new business_5.StockManagement().deductStock(productId, locationId, quantity, transaction);
            }
            await new business_3.LedgerManagement().createLedger({
                productId,
                quantity,
                price: Number(order.price || 0),
                uom: 'pcs',
                orderNo: order.orderNo,
                description: `Order completed for ${order.orderNo}`,
                locationId,
                type: 'ORDER_COMPLETED',
                createdBy: order.orderedBy,
            }, transaction);
        }
    }
    isTransitionAllowed(currentStatus, nextStatus, orderType) {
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
    normalizePayload(payload) {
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
    validatorBody(address) {
        const missingAttributes = [];
        if (!address.quantity) {
            missingAttributes.push("quantity");
        }
        if (!address.price) {
            missingAttributes.push("price");
        }
        if (!address.orderedBy && !address.user?.id && !address.createdBy) {
            missingAttributes.push("orderedBy");
        }
        return missingAttributes;
    }
}
exports.OrderManagement = OrderManagement;
//# sourceMappingURL=index.js.map