import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { WastePersistor } from "../data/persistor";
import { Waste } from "../entity";
import { Transaction } from "sequelize";
import { sequelize } from "../../../connection";


export class WasteManagement {

    async getWasteById(id: string): Promise<Waste> {
        return new Promise(async (res, rej) => {
            try {
                const resp = new WastePersistor().getById(id);
                if (!resp) {
                    return rej(new ApiError("Invalid ID", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

    async createWaste(body: Waste): Promise<Waste> {
        return new Promise(async (res, rej) => {
            try {

            } catch (err) {
                rej(err)
            }
        })
    }

    async updateWaste(id: string, body: Waste, userId: string): Promise<string> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {

            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }



    validatorWasteBody(body: Waste) {

    }
}

