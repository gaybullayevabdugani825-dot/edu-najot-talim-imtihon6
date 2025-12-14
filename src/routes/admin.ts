import { Router } from "express";
import { createTeacher, deleteTeacher, createGroup, createStudent } from "../controllers/adminController";
import { checkRole } from "../middlewares/auth";

const router = Router();

router.post("/teacher", checkRole("admin"), createTeacher);
router.delete("/teacher/:id", checkRole("admin"), deleteTeacher);
router.post("/group", checkRole("admin"), createGroup);
router.post("/student", checkRole("admin"), createStudent);

export default router;
