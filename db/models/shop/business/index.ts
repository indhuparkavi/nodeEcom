import { StatusCodes } from "http-status-codes";
import ApiError from "../../common/entitys";
import { ShopPersistor } from "../data/persistor";
import { Shop } from "../entity";
import { sequelize } from "../../../connection";
import { LocationManagement } from "../../location/business";

export class ShopManagement {

    async shopById(id: string): Promise<Shop> {
        return new Promise(async (res, rej) => {
            try {
                const shop = await new ShopPersistor().getById(id);
                if (!shop) {
                    return rej(new ApiError("Shop not found", StatusCodes.NOT_FOUND))
                }
                res(shop);
            } catch (err) {
                rej(err)
            }
        })
    }

    async createShop(shop: Shop): Promise<Shop> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const err = this.validatorShopBody(shop);
                if (err?.length) {
                    await transaction.rollback();
                    return rej(new ApiError(`Bad Request, missing attributes are ${err.join(',')}`, StatusCodes.BAD_REQUEST))
                }

                let locationId: string | undefined = shop.locationId;
                if ((shop as any).location) {
                    const locationManagement = new LocationManagement();
                    const createdLocation = await locationManagement.create((shop as any).location, transaction);
                    locationId = createdLocation.id;
                }

                if (!locationId) {
                    await transaction.rollback();
                    return rej(new ApiError('locationId is required', StatusCodes.BAD_REQUEST));
                }

                const shopPayload = {
                    ...shop,
                    locationId,
                } as any;
                delete shopPayload.location;

                const shopInfo = await new ShopPersistor().create(shopPayload, transaction)
                await transaction.commit();
                res(shopInfo);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    async updateShop(id: string, shop: Shop, userId: string): Promise<string> {
        return new Promise(async (res, rej) => {
            const transaction = await sequelize.transaction();
            try {
                const shopInfo = await new ShopPersistor().update(id, shop, transaction);
                await transaction.commit();
                res(shopInfo);
            } catch (err) {
                await transaction.rollback();
                rej(err)
            }
        })
    }

    validatorShopBody(shop: Shop) {
        const missingAttributes = []
        if (!shop.name) {
            missingAttributes.push("name")
        }
        if (!shop.locationId && !(shop as any).location) {
            missingAttributes.push("locationId")
        }
        if (!shop.contactNo) {
            missingAttributes.push("contactNo")
        }
        if (!shop.status) {
            missingAttributes.push("status")
        }
        return missingAttributes
    }
}

