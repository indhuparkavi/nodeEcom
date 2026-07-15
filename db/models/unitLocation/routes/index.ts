import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { UnitLocationManagement } from "../business";
import { SuccessResponse } from "../../common/entitys";
import { errorHandler } from "../../common/errorHandler";
import { AuthRequest, verifyToken } from "../../../middleware/verifyToken";
import { userAccess } from "../../../middleware/verifyUserPermission";

export const unitLocation = Router();


unitLocation.get('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const manage = new UnitLocationManagement();
            res.send(new SuccessResponse(await manage.locationById(id), 'Retrieved successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

unitLocation.get('/unit/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const manage = new UnitLocationManagement();
            res.send(new SuccessResponse(await manage.locationByUnitId(id), 'Retrieved successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

unitLocation.post('/', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const body = req.body;
            const manage = new UnitLocationManagement();
            res.send(new SuccessResponse(await manage.create(body), 'Created successfully', StatusCodes.CREATED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

unitLocation.put('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const body = req.body;
            const manage = new UnitLocationManagement();
            res.send(new SuccessResponse(await manage.updateLocation(id, body), 'Updated successfully', StatusCodes.ACCEPTED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)


