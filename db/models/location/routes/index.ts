import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { LocationManagement } from "../business";
import { SuccessResponse } from "../../common/entitys";
import { errorHandler } from "../../common/errorHandler";
import { AuthRequest, verifyToken } from "../../../middleware/verifyToken";
import { userAccess } from "../../../middleware/verifyUserPermission";

export const locationRouter = Router();

locationRouter.get('/', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const manage = new LocationManagement();
            res.send(new SuccessResponse(await manage.locations(), 'Retrieved successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

locationRouter.get('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const manage = new LocationManagement();
            res.send(new SuccessResponse(await manage.locationById(id), 'Retrieved successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

locationRouter.post('/', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const body = req.body;
            const manage = new LocationManagement();
            res.send(new SuccessResponse(await manage.create(body), 'Created successfully', StatusCodes.CREATED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

locationRouter.put('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const body = req.body;
            const manage = new LocationManagement();
            res.send(new SuccessResponse(await manage.updateLocation(id, body), 'Updated successfully', StatusCodes.ACCEPTED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)


