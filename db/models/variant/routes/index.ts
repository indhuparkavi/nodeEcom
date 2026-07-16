import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { VariantManagement } from "../business";
import { SuccessResponse } from "../../common/entitys";
import { errorHandler } from "../../common/errorHandler";
import { AuthRequest, verifyToken } from "../../../middleware/verifyToken";
import { userAccess } from "../../../middleware/verifyUserPermission";

export const variantRoute = Router();

variantRoute.get('/:id', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.id as string
            const manage = new VariantManagement();
            res.send(new SuccessResponse(await manage.variantById(id), 'Retrived successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

variantRoute.get('/product/:productId', verifyToken, userAccess,
    async (req: AuthRequest, res) => {
        try {
            const id = req.params.productId as string
            const manage = new VariantManagement();
            res.send(new SuccessResponse(await manage.variantById(id), 'Retrived successfully', StatusCodes.OK))
        } catch (err) {
            errorHandler(err, res)
        }
    }
)

// variantRoute.post('/', verifyToken, userAccess,
//     async (req: AuthRequest, res) => {
//         try {
//             const body = req.body;
//             const manage = new VariantManagement();
//             res.send(new SuccessResponse(await manage.createVariant(body), 'Created successfully', StatusCodes.CREATED))
//         } catch (err) {
//             errorHandler(err, res)
//         }
//     }
// )

// variantRoute.put('/:id', verifyToken, userAccess,
//     async (req: AuthRequest, res) => {
//         try {
//             const id = req.params.id as string
//             const body = req.body;
//             const manage = new VariantManagement();
//             res.send(new SuccessResponse(await manage.updateVariant(id, body), 'Updated successfully', StatusCodes.ACCEPTED))
//         } catch (err) {
//             errorHandler(err, res)
//         }
//     }
// )