"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoute = void 0;
const express_1 = require("express");
const http_status_codes_1 = require("http-status-codes");
const business_1 = require("../business");
const entitys_1 = require("../../common/entitys");
const errorHandler_1 = require("../../common/errorHandler");
const verifyToken_1 = require("../../../middleware/verifyToken");
const business_2 = require("../../auth/business");
const verifyUserPermission_1 = require("../../../middleware/verifyUserPermission");
const onlyAdmin_1 = require("../../../middleware/onlyAdmin");
exports.userRoute = (0, express_1.Router)();
exports.userRoute.get('/', verifyToken_1.verifyToken, onlyAdmin_1.onlyAdmin, async (req, res) => {
    try {
        const manage = new business_1.UserManagement();
        res.send(new entitys_1.SuccessResponse(await manage.users(req.user), 'Retrived successfully', http_status_codes_1.StatusCodes.OK));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, req);
    }
});
exports.userRoute.get('/:id', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
        const id = req.params.id;
        const manage = new business_1.UserManagement();
        res.send(new entitys_1.SuccessResponse(await manage.user(id, req.user), 'Retrived successfully', http_status_codes_1.StatusCodes.OK));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, req);
    }
});
exports.userRoute.post('/', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
        const body = req.body;
        const manage = new business_1.UserManagement();
        res.send(new entitys_1.SuccessResponse(await manage.createUser(body), 'Created successfully', http_status_codes_1.StatusCodes.CREATED));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
exports.userRoute.delete('/:id', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
        const id = req.params.id;
        const management = new business_1.UserManagement();
        res.send(new entitys_1.SuccessResponse(await management.deleteUser(id), 'Deleted successfully', http_status_codes_1.StatusCodes.ACCEPTED));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, req);
    }
});
exports.userRoute.put('/resetPassword', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
        const body = req.body;
        const user = req.user;
        const management = new business_2.AuthManagement();
        res.send(new entitys_1.SuccessResponse(await management.resetPassword(body, user), 'Updated successfully', http_status_codes_1.StatusCodes.ACCEPTED));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, req);
    }
});
//# sourceMappingURL=index.js.map