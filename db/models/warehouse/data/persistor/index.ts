import { Transaction } from "sequelize";
import { WarehouseModel } from "..";
import { Warehouse } from "../../entity";
import UserModel from "../../../user/data/user";
import ProfileModel from "../../../profile/data";
import { LocationModel } from "../../../location/data";
import { AddressModel } from "../../../address/data";


export class WarehousePersistor {
    async get(): Promise<Warehouse[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await WarehouseModel.findAll({
                    include: [
                        {
                            model: LocationModel,
                            as: "location",
                            include: [{
                                model: AddressModel,
                                as: "address",
                            }],
                        },
                        {
                            model: UserModel,
                            as: "supervisor",
                            include: [{
                                model: ProfileModel,
                                as: "profile",
                                required: false,
                            }],
                            required: false,
                        },
                    ],
                });
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }
    async getById(id: string, transaction?: Transaction): Promise<Warehouse | null> {
        return WarehouseModel.findOne({
            where: { id },
            include: [
                {
                    model: LocationModel,
                    as: "location",
                    include: [{
                        model: AddressModel,
                        as: "address",
                    }],
                },
                {
                    model: UserModel,
                    as: "supervisor",
                    include: [{
                        model: ProfileModel,
                        as: "profile",
                        required: false,
                    }],
                    required: false,
                },
            ],
            transaction,
        });
    }

    async create(body: Warehouse & { locationId: string }, transaction?: Transaction): Promise<Warehouse> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await WarehouseModel.create({
                    name: body.name,
                    locationId: body.locationId,
                    supervisorId: body.supervisorId !== undefined
                        ? body.supervisorId
                        : body.supervisor?.id,
                    status: body.status,
                    storageCapacity: body.storageCapacity,
                    storageAvailable: body.storageAvailable,
                    storageOccupied: body.storageOccupied,
                    contactNo: body.contactNo,
                    createdAt: new Date()
                }, { transaction: transaction });
                if (resp)
                    res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, body: Warehouse, transaction?: Transaction): Promise<string> {
        return new Promise(async (res, rej) => {
            try {
                const { supervisor, location, ...attributes } = body;
                const hasSupervisorInput = body.supervisorId !== undefined || supervisor !== undefined;
                const supervisorId = body.supervisorId !== undefined
                    ? body.supervisorId
                    : supervisor?.id ?? null;
                const payload = {
                    ...attributes,
                    ...(hasSupervisorInput ? { supervisorId } : {}),
                };
                const resp = await WarehouseModel.update(payload, {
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
}