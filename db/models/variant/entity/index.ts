import { Color } from "../../color/entity";
import { Product } from "../../product/entity";
import { Size } from "../../size/entity";
import { Stock } from "../../stock/entity";

export class Variant {
    id?: string;
    price: number;
    color?: Color;
    size?: Size;
    productId: string;
    stockId?: string;
    product?: Product;
    type?: string;
    image?: string;
    stock: Stock;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(price: number, productId: string, stock: Stock, color?: Color, size?: Size, id?: string) {
        this.id = id;
        this.price = price;
        this.stock = stock;
        this.color = color;
        this.size = size;
        this.productId = productId;
    }
}
