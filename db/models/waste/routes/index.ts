import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { SuccessResponse } from "../../common/entitys";
import { errorHandler } from "../../common/errorHandler";
import { AuthRequest, verifyToken } from "../../../middleware/verifyToken";
import { userAccess } from "../../../middleware/verifyUserPermission";

export const wasteRouter = Router();

wasteRouter.get('/', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

wasteRouter.post('/', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

wasteRouter.put('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

