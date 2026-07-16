import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { Color } from "../entity";
import { ColorPersistor } from "../data/persistor";


export class ColorManagement {

    async getColors(): Promise<Color[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new ColorPersistor().get();
                if (!resp) {
                    return rej(new ApiError("Colors not found", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

}