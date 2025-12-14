import { Router } from "express";
import type { Request, Response } from "express-serve-static-core";
import { getMyGroup } from "../controllers/studentController";
import { checkRole } from "../middlewares/auth";

const router = Router();

router.get(
  "/my-group/:student_id",
  checkRole("student"),
  (req: Request, res: Response) => {
    getMyGroup(req, res);
  }
);

export default router;
