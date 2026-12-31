import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { StockManagement } from "../business";
import { SuccessResponse } from "../../common/entitys";
import { errorHandler } from "../../common/errorHandler";
import { AuthRequest, verifyToken } from "../../../middleware/verifyToken";
import { userAccess } from "../../../middleware/verifyUserPermission";

export const stockRouter = Router();

stockRouter.get('/', verifyToken, userAccess,
    async (_req: AuthRequest, res) => {
        try {
            const manage = new StockManagement();
            res.send(new SuccessResponse(await manage.listStocks(), 'Retrieved successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

stockRouter.get('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const manage = new StockManagement();
            res.send(new SuccessResponse(await manage.stockById(id), 'Retrived successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

stockRouter.get('/location/:locationId', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.locationId as string
            const manage = new StockManagement();
            res.send(new SuccessResponse(await manage.stockByLocationId(id), 'Retrived successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

stockRouter.post('/', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const body = req.body;
            const manage = new StockManagement();
            res.send(new SuccessResponse(await manage.createStock(body), 'Created successfully', StatusCodes.CREATED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

stockRouter.put('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const body = req.body;
            const manage = new StockManagement();
            res.send(new SuccessResponse(await manage.updateStock(id, body), 'Updated successfully', StatusCodes.ACCEPTED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)
