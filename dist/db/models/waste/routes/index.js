"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wasteRouter = void 0;
const express_1 = require("express");
const errorHandler_1 = require("../../common/errorHandler");
const verifyToken_1 = require("../../../middleware/verifyToken");
const verifyUserPermission_1 = require("../../../middleware/verifyUserPermission");
exports.wasteRouter = (0, express_1.Router)();
exports.wasteRouter.get('/', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
exports.wasteRouter.post('/', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
exports.wasteRouter.put('/:id', verifyToken_1.verifyToken, verifyUserPermission_1.userAccess, async (req, res) => {
    try {
    }
    catch (err) {
        (0, errorHandler_1.errorHandler)(err, res);
    }
});
//# sourceMappingURL=index.js.map