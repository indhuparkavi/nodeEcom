"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.variantRoute = void 0;
const express_1 = require("express");
const http_status_codes_1 = require("http-status-codes");
const business_1 = require("../business");
const entitys_1 = require("../../common/entitys");
const errorHandler_1 = require("../../common/errorHandler");
const verifyToken_1 = require("../../../middleware/verifyToken");
const verifyUserPermission_1 = require("../../../middleware/verifyUserPermission");
exports.variantRoute = (0, express_1.Router)();
exports.variantRoute.get('/:id', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
        const id = req.params.id;
        const manage = new business_1.VariantManagement();
        res.send(new entitys_1.SuccessResponse(await manage.variantById(id), 'Retrived successfully', http_status_codes_1.StatusCodes.OK));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
exports.variantRoute.get('/product/:productId', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
        const id = req.params.productId;
        const manage = new business_1.VariantManagement();
        res.send(new entitys_1.SuccessResponse(await manage.variantById(id), 'Retrived successfully', http_status_codes_1.StatusCodes.OK));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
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
//# sourceMappingURL=index.js.map