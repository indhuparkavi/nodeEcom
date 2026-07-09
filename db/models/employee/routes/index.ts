import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { EmployeeManagement } from "../business";
import { SuccessResponse } from "../../common/entitys";
import { errorHandler } from "../../common/errorHandler";
import { AuthRequest, verifyToken } from "../../../middleware/verifyToken";
import { userAccess } from "../../../middleware/verifyUserPermission";

export const employeeRouter = Router();

employeeRouter.get('/user', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const manage = new EmployeeManagement();
            res.send(new SuccessResponse(await manage.employeeById(id), 'Retrived successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

employeeRouter.post('/', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const body = req.body;
            const manage = new EmployeeManagement();
            res.send(new SuccessResponse(await manage.createEmployee(body), 'Created successfully', StatusCodes.CREATED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

employeeRouter.put('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const body = req.body;
            const manage = new EmployeeManagement();
            res.send(new SuccessResponse(await manage.updateEmployee(id, body, req.user.id), 'Updated successfully', StatusCodes.ACCEPTED))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)
