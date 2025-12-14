import { Request, Response, NextFunction } from "express-serve-static-core";

export function checkRole(role: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.headers["role"] as string;
    if (userRole !== role) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
}

export function isAuthenticated(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).json({ message: "Unauthorized" });
  } 
  next();
} 
