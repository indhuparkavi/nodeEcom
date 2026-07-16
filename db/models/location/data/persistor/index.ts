import { Transaction } from "sequelize";
import { LocationModel } from "..";
import { Location } from "../../entity";


export class LocationPersistor {
    async get(): Promise<Location[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await LocationModel.findAll();
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getById(id: string): Promise<Location> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await LocationModel.findOne({
                    where: { id: id }
                });
                if (resp)
                    res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async getByAddressId(addressId: string): Promise<Location> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await LocationModel.findOne({
                    where: { addressId: addressId }
                });
                if (resp)
                    res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async create(body: Location, transaction?: Transaction): Promise<Location> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await LocationModel.create({
                    ...body,
                    createdAt: new Date(),
                    addressId: body.address.id
                } as any, { transaction: transaction });
                if (resp)
                    res(resp as any);
            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, body: Location, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await LocationModel.update(body, {
                    where: { id: id },
                    transaction: transaction
                });
                if (resp[0] > 0)
                    res(id);
            } catch (err) {
                rej(err)
            }
        })
    }

    async delete(id: string, transaction?: Transaction): Promise<number> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await LocationModel.destroy({
                    where: { id: id },
                    transaction: transaction
                });
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }
}
