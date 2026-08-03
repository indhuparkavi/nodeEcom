import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { ColorManagement } from "../business";
import { SuccessResponse } from "../../common/entitys";
import { errorHandler } from "../../common/errorHandler";
import { AuthRequest, verifyToken } from "../../../middleware/verifyToken";
import { userAccess } from "../../../middleware/verifyUserPermission";

export const colorRoute = Router();

colorRoute.get('/', verifyToken, userAccess, async (req: AuthRequest, res) => {
    try {
        const manage = new ColorManagement();
        res.send(new SuccessResponse(await manage.getColors(), 'Retrieved successfully', StatusCodes.OK));
    } catch (err) {
        errorHandler(err, res);
    }
});
