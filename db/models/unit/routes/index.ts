import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { UnitManagement } from "../business";
import { SuccessResponse } from "../../common/entitys";
import { errorHandler } from "../../common/errorHandler";
import { AuthRequest, verifyToken } from "../../../middleware/verifyToken";
import { userAccess } from "../../../middleware/verifyUserPermission";

export const unitRoute = Router();

unitRoute.get('/', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const manage = new UnitManagement();
            res.send(new SuccessResponse(await manage.getAll(), 'Retrived successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

unitRoute.get('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const manage = new UnitManagement();
            res.send(new SuccessResponse(await manage.getById(id), 'Retrived successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

unitRoute.get('/warehouse/:warehouseId', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.warehouseId as string
            const manage = new UnitManagement();
            res.send(new SuccessResponse(await manage.getByWarehouseId(id), 'Retrived successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

unitRoute.post('/', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const body = req.body;
            const manage = new UnitManagement();
            res.send(new SuccessResponse(await manage.createUnit(body), 'Created successfully', StatusCodes.CREATED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

unitRoute.put('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const body = req.body;
            const manage = new UnitManagement();
            res.send(new SuccessResponse(await manage.updateUnit(id, body, req.user.id), 'Updated successfully', StatusCodes.ACCEPTED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)
