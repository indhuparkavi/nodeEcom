import { SubCategory } from "../../subCategory/entity";

export class Product {
    id?: string;
    name: string;
    description: string;
    subCategory: SubCategory;
    type?: string;
    color?: string;
    createdAt?: Date;
    updatedAt?: Date;
    constructor(name: string, description: string, subCategory: SubCategory) {
        this.name = name;
        this.description = description;
        this.subCategory = subCategory;
    }
}