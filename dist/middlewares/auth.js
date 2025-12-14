"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkRole = checkRole;
function checkRole(role) {
    return (req, res, next) => {
        const userRole = req.headers["role"];
        if (userRole !== role) {
            return res.status(403).json({ message: "Forbidden" });
        }
        next();
    };
}
