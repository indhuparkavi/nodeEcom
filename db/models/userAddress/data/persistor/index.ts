import { Transaction } from "sequelize";
import UserAddressModel from "..";
import { AddressModel } from "../../../address/data";
import { UserAddress } from "../../entity";

export class UserAddressPersistor {
    async getByUserId(userId: string): Promise<UserAddress[]> {
        return new Promise(async (res, rej) => {
            try {
                const userAddresses = await UserAddressModel.findAll({
                    where: { userId },
                    include: [{
                        model: AddressModel,
                        as: 'address'
                    }]
                });
                res(userAddresses);
            } catch (err) {
                rej(err);
            }
        });
    }

    async getUserDefaultAddress(userId: string): Promise<UserAddress | null> {
        return new Promise(async (res, rej) => {
            try {
                const defaultAddress = await UserAddressModel.findOne({
                    where: { userId, isDefault: true },
                    include: [{
                        model: AddressModel,
                        as: 'address'
                    }]
                });
                res(defaultAddress);
            } catch (err) {
                rej(err);
            }
        });
    }

    async countByAddressId(addressId: string, transaction?: Transaction): Promise<number> {
        return UserAddressModel.count({
            where: { addressId },
            transaction,
        });
    }

    async create(payload: Partial<UserAddress>, transaction?: Transaction): Promise<UserAddress> {
        return new Promise(async (res, rej) => {
            try {
                const userAddress = await UserAddressModel.create({
                    userId: payload.userId as string,
                    addressId: payload.addressId as string,
                    isDefault: payload.isDefault || false,
                    createdAt: new Date()
                }, { transaction });
                res(userAddress);
            } catch (err) {
                rej(err);
            }
        });
    }

    async updateDefaultAddress(userId: string, addressId: string, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                await UserAddressModel.update({ isDefault: false }, { where: { userId }, transaction });
                const [updated] = await UserAddressModel.update({ isDefault: true }, {
                    where: { userId, addressId },
                    transaction
                });
                if (updated > 0) {
                    res(addressId);
                } else {
                    res("");
                }
            } catch (err) {
                rej(err);
            }
        });
    }

    async update(userId: string, addressId: string, payload: Partial<UserAddress>, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const [updated] = await UserAddressModel.update(payload, {
                    where: { userId, addressId },
                    transaction
                });
                if (updated > 0) {
                    res(addressId);
                } else {
                    res("");
                }
            } catch (err) {
                rej(err);
            }
        });
    }

    async delete(userId: string, addressId: string, transaction?: Transaction): Promise<number> {
        return new Promise(async (res, rej) => {
            try {
                const deletedRows = await UserAddressModel.destroy({
                    where: { userId, addressId },
                    transaction
                });
                res(deletedRows);
            } catch (err) {
                rej(err);
            }
        });
    }
}
