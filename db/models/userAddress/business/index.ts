import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { UserAddressPersistor } from "../data/persistor";
import { UserAddress } from "../entity";
import { Transaction } from "sequelize";

export class UserAddressManagement {
    async getByUserId(userId: string): Promise<UserAddress[]> {
        return new Promise(async (res, rej) => {
            try {
                const userAddresses = await new UserAddressPersistor().getByUserId(userId);
                res(userAddresses);
            } catch (err) {
                rej(err);
            }
        });
    }

    async getUserDefaultAddress(userId: string): Promise<UserAddress | null> {
        return new Promise(async (res, rej) => {
            try {
                const defaultAddress = await new UserAddressPersistor().getUserDefaultAddress(userId);
                res(defaultAddress);
            } catch (err) {
                rej(err);
            }
        });
    }

    async create(userId: string, addressId: string, body: Partial<UserAddress>, transaction?: Transaction): Promise<UserAddress> {
        return new Promise(async (res, rej) => {
            try {
                const isUserDefaultAddress = await new UserAddressManagement().getUserDefaultAddress(userId)
                const userAddress = await new UserAddressPersistor().create({
                    userId,
                    addressId,
                    isDefault: body.isDefault ?? !isUserDefaultAddress,
                }, transaction);
                res(userAddress);
            } catch (err) {
                rej(err);
            }
        });
    }

    async updateDefaultAddress(userId: string, addressId: string, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const result = await new UserAddressPersistor().updateDefaultAddress(userId, addressId, transaction);
                res(result);
            } catch (err) {
                rej(err);
            }
        });
    }

    async update(userId: string, addressId: string, body: Partial<UserAddress>, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const result = await new UserAddressPersistor().update(userId, addressId, body, transaction);
                res(result);
            } catch (err) {
                rej(err);
            }
        });
    }

    async delete(userId: string, addressId: string, transaction?: Transaction): Promise<number> {
        return new Promise(async (res, rej) => {
            try {
                const result = await new UserAddressPersistor().delete(userId, addressId, transaction);
                res(result);
            } catch (err) {
                rej(err);
            }
        });
    }
}
