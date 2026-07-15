import { Address } from "../../address/entity";
import { User } from "../../user/entity";

export class UserAddress {
    id?: string;
    userId!: string;
    addressId!: string;
    address?: Address;
    user?: User;
    isDefault?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
