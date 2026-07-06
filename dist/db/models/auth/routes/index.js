"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRoute = void 0;
const express_1 = require("express");
const http_status_codes_1 = require("http-status-codes");
const business_1 = require("../business");
const entitys_1 = require("../../common/entitys");
const errorHandler_1 = require("../../common/errorHandler");
exports.authRoute = (0, express_1.Router)();
exports.authRoute.post('/customer/signUp', async (req, res) => {
    try {
        const manage = new business_1.AuthManagement();
        res.send(new entitys_1.SuccessResponse(await manage.signUp(req.body, "customer"), 'Created successfully', http_status_codes_1.StatusCodes.OK));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
exports.authRoute.post('/seller/signUp', async (req, res) => {
    try {
        const manage = new business_1.AuthManagement();
        res.send(new entitys_1.SuccessResponse(await manage.signUp(req.body, "seller"), 'Created successfully', http_status_codes_1.StatusCodes.OK));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
exports.authRoute.post('/login', async (req, res) => {
    try {
        const body = req.body;
        const manage = new business_1.AuthManagement();
        res.send(new entitys_1.SuccessResponse(await manage.login(body), 'Successfully Login', http_status_codes_1.StatusCodes.CREATED));
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
//# sourceMappingURL=index.js.map