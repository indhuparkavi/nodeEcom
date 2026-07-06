"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userAccess = void 0;
const permissions_1 = require("../../permissions");
const map = new Map();
map.set("post", "create");
map.set("put", "update");
map.set("get", "get");
map.set("delete", "delete");
const userAccess = (req, res, next) => {
    try {
        const user = req.user;
        const resource = req.baseUrl.match(/\/api\/([^\/]+)/)?.[1];
        const method = req.method.toLowerCase();
        if (!resource) {
            return res.status(400).json({ message: "Invalid resource" });
        }
        const hasPermission = permissions_1.permissions.some(permission => permission.role === user.role.name &&
            permission.resources.some(resourceInfo => resourceInfo.resource === resource &&
                resourceInfo.authorize.some(auth => map.get(method) === auth.name)));
        if (!hasPermission) {
            return res.status(403).json({ message: "Forbidden: Permission deniedc" });
        }
        next();
    }
    catch (error) {
        return res.status(403).json({ message: "Forbidden: Permission deniedc" });
    }
};
exports.userAccess = userAccess;
//# sourceMappingURL=verifyUserPermission.js.map