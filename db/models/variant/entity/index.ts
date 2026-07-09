export class Variant {
    id?: string;
    price: number;
    color?: string;
    size?: string;
    productId: string;
    createdAt?: Date;
    updatedAt?: Date;

    constructor(price: number, productId: string, color?: string, size?: string, id?: string) {
        this.id = id;
        this.price = price;
        this.color = color;
        this.size = size;
        this.productId = productId;
    }
}
