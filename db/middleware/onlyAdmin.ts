import { NextFunction, Response } from "express";
import { Role } from "../../permissions";
import { User } from "../models/user/entity";
import { AuthRequest } from "./verifyToken";

export const onlyAdmin = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {

    try {
        const user = req.user as User;

        if (user.role.name != Role.admin) {
            return res.status(403).json({ message: "Forbidden: Permission denied" });
        }
        next();
    } catch (error) {
        return res.status(403).json({ message: "Forbidden: Permission denied" });
    }
}