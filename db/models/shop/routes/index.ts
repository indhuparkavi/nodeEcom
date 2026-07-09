import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { ShopManagement } from "../business";
import { SuccessResponse } from "../../common/entitys";
import { errorHandler } from "../../common/errorHandler";
import { AuthRequest, verifyToken } from "../../../middleware/verifyToken";
import { userAccess } from "../../../middleware/verifyUserPermission";

export const shopRouter = Router();

shopRouter.get('/user', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.user.id as string
            const manage = new ShopManagement();
            res.send(new SuccessResponse(await manage.shopById(id), 'Retrived successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

shopRouter.post('/', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const body = req.body;
            const manage = new ShopManagement();
            res.send(new SuccessResponse(await manage.createShop(body), 'Created successfully', StatusCodes.CREATED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

shopRouter.put('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const body = req.body;
            const manage = new ShopManagement();
            res.send(new SuccessResponse(await manage.updateShop(id, body, req.user.id), 'Updated successfully', StatusCodes.ACCEPTED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)
