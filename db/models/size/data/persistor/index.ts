import { SizeModel } from "..";
import { Size } from "../../entity";


export class SizePersistor {

    async get(): Promise<Size[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await SizeModel.findAll();
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

}
