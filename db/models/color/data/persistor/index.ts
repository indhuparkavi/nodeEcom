import { Transaction } from "sequelize";
import { ColorModel } from "..";
import { Color } from "../../entity";


export class ColorPersistor {

    async get(): Promise<Color[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await ColorModel.findAll();
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

}
