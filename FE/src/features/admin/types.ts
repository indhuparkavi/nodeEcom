export interface ApiListResponse<T> {
    data: T[];
    message?: string;
    statusCode?: number;
}

export interface Warehouse { id?: string; name: string; status: string; storageCapacity: number; storageAvailable: number; storageOccupied: number; locationId?: string; location?: any; }
export interface Shop { id?: string; name: string; status: string; contactNo: string; locationId?: string; location?: any; }
export interface Unit { id?: string; name: string; status: string; warehouseId: string; }
export interface UnitLocation { id?: string; name: string; status: string; unitId: string; }
export interface Product { id?: string; name: string; description: string; subCategory?: { id?: string; name?: string }; subCategoryId?: string; stock?: any; variant?: any; }
export interface Category { id?: string; name: string; }
export interface Size { id?: string; name: string; }
export interface Color { id?: string; name: string; }
export interface Order { id?: string; orderNo?: string; orderedBy?: string; status: string; orderType?: string; quantity?: number; price?: number; }
export interface Invoice { id?: string; invoiceNo: string; orderId?: string; productId?: string; quantity?: number; createdBy?: string; }
export interface Payment { id?: string; status: string; invoice?: { id?: string }; }
export interface Delivery { id?: string; status: string; trackingId?: string; order?: { id?: string }; estimatedDate?: string; deliveriedDate?: string; }
export interface Ledger { id?: string; productId: string; quantity: number; price: number; uom: string; orderNo?: string; description?: string; locationId?: string; type?: string; createdBy?: string; }
export interface Profile { id?: string; contact?: string; email?: string; }
export interface User { id?: string; name?: string; email?: string; role?: { name?: string }; }
