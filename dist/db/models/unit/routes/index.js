"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unitRoute = void 0;
const express_1 = require("express");
const http_status_codes_1 = require("http-status-codes");
const business_1 = require("../business");
const entitys_1 = require("../../common/entitys");
const errorHandler_1 = require("../../common/errorHandler");
const verifyToken_1 = require("../../../middleware/verifyToken");
const verifyUserPermission_1 = require("../../../middleware/verifyUserPermission");
exports.unitRoute = (0, express_1.Router)();
exports.unitRoute.get('/', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
        const id = req.params.id;
        const manage = new business_1.UnitManagement();
        res.send(new entitys_1.SuccessResponse(await manage.getAll(), 'Retrived successfully', http_status_codes_1.StatusCodes.OK));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
exports.unitRoute.get('/:id', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
        const id = req.params.id;
        const manage = new business_1.UnitManagement();
        res.send(new entitys_1.SuccessResponse(await manage.getById(id), 'Retrived successfully', http_status_codes_1.StatusCodes.OK));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
exports.unitRoute.get('/warehouse/:warehouseId', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
        const id = req.params.warehouseId;
        const manage = new business_1.UnitManagement();
        res.send(new entitys_1.SuccessResponse(await manage.getByWarehouseId(id), 'Retrived successfully', http_status_codes_1.StatusCodes.OK));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
exports.unitRoute.post('/', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
        const body = req.body;
        const manage = new business_1.UnitManagement();
        res.send(new entitys_1.SuccessResponse(await manage.createUnit(body), 'Created successfully', http_status_codes_1.StatusCodes.CREATED));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
exports.unitRoute.put('/:id', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
        const id = req.params.id;
        const body = req.body;
        const manage = new business_1.UnitManagement();
        res.send(new entitys_1.SuccessResponse(await manage.updateUnit(id, body, req.user.id), 'Updated successfully', http_status_codes_1.StatusCodes.ACCEPTED));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
//# sourceMappingURL=index.js.map