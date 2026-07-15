import { Transaction } from "sequelize";
import { AddressModel } from "..";
import { Address } from "../../entity";


export class AddressPersistor {
    async getById(id: string): Promise<Address> {
        return new Promise(async (res, rej) => {
            try {
                const address = await AddressModel.findOne({
                    where: { id: id }
                });
                if (address)
                    res(address);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(addressInfo: Address, transaction?: Transaction): Promise<Address> {
        return new Promise(async (res, rej) => {
            try {
                const address = await AddressModel.create({
                    ...addressInfo,
                    createdAt: new Date(),
                }, transaction ? { transaction } : {});
                if (address)
                    res(address);
            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, address: Address, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const addressInfo = await AddressModel.update(address, {
                    where: { id: id },
                    transaction: transaction
                });
                if (addressInfo[0] > 0)
                    res(id);
            } catch (err) {
                rej(err)
            }
        })
    }

    async delete(id: string, transaction?: Transaction): Promise<number> {
        return new Promise(async (res, rej) => {
            try {
                const address = await AddressModel.destroy({
                    where: { id: id },
                    transaction: transaction
                });
                res(address);
            } catch (err) {
                rej(err)
            }
        })
    }
}