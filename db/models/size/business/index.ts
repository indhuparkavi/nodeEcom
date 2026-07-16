import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { Size } from "../entity";
import { SizePersistor } from "../data/persistor";


export class SizeManagement {

    async getSizes(): Promise<Size[]> {
        return new Promise(async (res, rej) => {
            try {
                const resp = await new SizePersistor().get();
                if (!resp) {
                    return rej(new ApiError("Sizes not found", StatusCodes.NOT_FOUND))
                }
                res(resp);
            } catch (err) {
                rej(err)
            }
        })
    }

}