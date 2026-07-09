import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { WarehouseManagement } from "../business";
import { SuccessResponse } from "../../common/entitys";
import { errorHandler } from "../../common/errorHandler";
import { AuthRequest, verifyToken } from "../../../middleware/verifyToken";
import { userAccess } from "../../../middleware/verifyUserPermission";

export const warehouseRouter = Router();

warehouseRouter.get('/', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const manage = new WarehouseManagement();
            res.send(new SuccessResponse(await manage.warehouses(), 'Retrived successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

warehouseRouter.get('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const manage = new WarehouseManagement();
            res.send(new SuccessResponse(await manage.warehouseById(id), 'Retrived successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)


warehouseRouter.post('/', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const body = req.body;
            const manage = new WarehouseManagement();
            res.send(new SuccessResponse(await manage.createWarehouse(body), 'Created successfully', StatusCodes.CREATED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

warehouseRouter.put('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const body = req.body;
            const manage = new WarehouseManagement();
            res.send(new SuccessResponse(await manage.updateWarehouse(id, body, req.user.id), 'Updated successfully', StatusCodes.ACCEPTED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)
