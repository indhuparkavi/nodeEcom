import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { SizeManagement } from "../business";
import { SuccessResponse } from "../../common/entitys";
import { errorHandler } from "../../common/errorHandler";
import { AuthRequest, verifyToken } from "../../../middleware/verifyToken";
import { userAccess } from "../../../middleware/verifyUserPermission";

export const sizeRoute = Router();

sizeRoute.get('/', verifyToken, userAccess, async (req: AuthRequest, res) => {
    try {
        const manage = new SizeManagement();
        res.send(new SuccessResponse(await manage.getSizes(), 'Retrieved successfully', StatusCodes.OK));
    } catch (err) {
        errorHandler(err, res);
    }
});
