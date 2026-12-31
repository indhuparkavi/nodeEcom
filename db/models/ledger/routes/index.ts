import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { LedgerManagement } from "../business";
import { SuccessResponse } from "../../common/entitys";
import { errorHandler } from "../../common/errorHandler";
import { AuthRequest, verifyToken } from "../../../middleware/verifyToken";
import { userAccess } from "../../../middleware/verifyUserPermission";

export const ledgerRouter = Router();

ledgerRouter.get('/', verifyToken,
    async (_req, res) => {
        try {
            const manage = new LedgerManagement();
            res.send(new SuccessResponse(await manage.getLedger(), 'Retrieved successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

ledgerRouter.get('/user', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const manage = new LedgerManagement();
            res.send(new SuccessResponse(await manage.ledgerById(id), 'Retrived successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

ledgerRouter.post('/', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const body = req.body;
            const manage = new LedgerManagement();
            res.send(new SuccessResponse(await manage.createLedger(body), 'Created successfully', StatusCodes.CREATED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

ledgerRouter.put('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const body = req.body;
            const manage = new LedgerManagement();
            res.send(new SuccessResponse(await manage.updateLedger(id, body, req.user.id), 'Updated successfully', StatusCodes.ACCEPTED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)
