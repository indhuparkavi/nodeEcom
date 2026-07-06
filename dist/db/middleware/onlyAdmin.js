"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onlyAdmin = void 0;
const permissions_1 = require("../../permissions");
const onlyAdmin = (req, res, next) => {
    try {
        const user = req.user;
        if (user.role.name != permissions_1.Role.admin) {
            return res.status(403).json({ message: "Forbidden: Permission denied" });
        }
        next();
    }
    catch (error) {
        return res.status(403).json({ message: "Forbidden: Permission denied" });
    }
};
exports.onlyAdmin = onlyAdmin;
//# sourceMappingURL=onlyAdmin.js.map