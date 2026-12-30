import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { AddressPersistor } from "../data/persistor";
import { Address } from "../entity";
import { Transaction } from "sequelize";
import { sequelize } from "../../../connection";
import { UserAddressManagement } from "../../userAddress/business";


export class AddressManagement {


    async address(id: string): Promise<Address> {
        return new Promise(async (res, rej) => {
            try {
                const address = await new AddressPersistor().getById(id);
                if (!address) {
                    return rej(new ApiError("Address not found", StatusCodes.NOT_FOUND))
                }
                res(address);
            } catch (err) {
                rej(err)
            }
        })
    }

    async addressByUserId(userId: string): Promise<any[]> {
        return new Promise(async (res, rej) => {
            try {
                const addresses = await new UserAddressManagement().getByUserId(userId);
                if (addresses.length == 0) {
                    return rej(new ApiError("Address not found for given user", StatusCodes.NOT_FOUND))
                }
                res(addresses);
            } catch (err) {
                rej(err)
            }
        })
    }

    async defaultAddressByUserId(userId: string): Promise<any> {
        return new Promise(async (res, rej) => {
            try {
                const defaultAddress = await new UserAddressManagement().getUserDefaultAddress(userId);
                res(defaultAddress);
            } catch (err) {
                rej(err)
            }
        })
    }


    async createAddressCustomer(address: Address & { userId?: string; isDefault?: boolean }): Promise<Address> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                if (!address.userId) {
                    return rej(new ApiError(`Bad Request, missing user id`, StatusCodes.BAD_REQUEST))
                }
                const err = this.validatorAddressBody(address);
                if (err?.length) {
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const addressInfo = await new AddressPersistor().create(address, transaction)
                if (address.userId && addressInfo.id) {
                    const userAddressManagement = new UserAddressManagement();
                    await userAddressManagement.create(address.userId, addressInfo.id, {
                        isDefault: address.isDefault,
                    }, transaction);
                } else {
                    return rej(new ApiError(`Bad Request, missing address id`, StatusCodes.BAD_REQUEST))
                }
                await transaction.commit();
                res(addressInfo);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    async createAddress(address: Address, transaction?: Transaction): Promise<Address> {
        return new Promise(async (res, rej) => {
            try {
                const err = this.validatorAddressBody(address);
                if (err?.length) {
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }
                const addressInfo = await new AddressPersistor().create(address, transaction)
                res(addressInfo);
            } catch (err) {
                rej(err)
            }
        })
    }

    async updateAddress(id: string, address: Address): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const addressInfo = await new AddressPersistor().update(id, address);
                res(addressInfo);
            } catch (err) {
                rej(err)
            }
        })
    }

    async updateCustomerDefaultAddress(userId: string, addressId: string): Promise<string> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const userAddress = await new UserAddressManagement().getUserDefaultAddress(userId);

                if (userAddress?.address?.id == addressId) {
                    return rej(new ApiError(`Bad Request, already set as default`, StatusCodes.BAD_REQUEST))
                }
                const addressInfo = await new UserAddressManagement().updateDefaultAddress(userId, addressId, transaction);
                await transaction.commit();
                res(addressInfo);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }


    async deleteAddress(userId: string, id: string): Promise<number> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const addressInfo = await new AddressPersistor().delete(id, transaction);
                await new UserAddressManagement().delete(userId, id, transaction);
                await transaction.commit();
                res(addressInfo);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    validatorAddressBody(address: Partial<Address>) {
        const missingAttributes = []
        if (!address.addressType) {
            missingAttributes.push("addressType")
        }
        if (!address.street) {
            missingAttributes.push("street")
        }
        if (!address.city) {
            missingAttributes.push("city")
        }
        if (!address.state) {
            missingAttributes.push("state")
        }
        if (!address.country) {
            missingAttributes.push("country")
        }
        if (!address.zip) {
            missingAttributes.push("zip")
        }
        return missingAttributes
    }
}
