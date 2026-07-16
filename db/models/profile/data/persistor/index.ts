import { Transaction } from "sequelize";
import ProfileModel from "..";
import { Profile } from "../../entity";


export class ProfilePersistor {

    // async getByUserId(userId: string): Promise<Profile | null> {
    //     return new Promise(async (res, rej) => {
    //         try {
    //             const response = await ProfileModel.findOne({
    //                 where: { userId: userId }
    //             });
    //             res(response);
    //         } catch (err) {
    //             rej(err)
    //         }
    //     })
    // }

    async create(payload: Profile, transaction?: Transaction): Promise<Profile> {
        return new Promise(async (res, rej) => {
            try {
                const response = await ProfileModel.create({
                    ...payload,
                    createdAt: new Date(),
                }, transaction ? { transaction } : {});
                if (response)
                    res(response);
            } catch (err) {
                rej(err)
            }
        })
    }

    async update(id: string, payload: Profile, transaction?: Transaction): Promise<string | null> {
        return new Promise(async (res, rej) => {
            try {
                const response = await ProfileModel.update(payload, {
                    where: { id },
                    transaction,
                });
                if (response[0] > 0)
                    res(id);
                else res(null)
            } catch (err) {
                rej(err)
            }
        })
    }
}