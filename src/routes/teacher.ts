import { Router } from "express";
import { getMyGroups, addStudentToGroup, removeStudentFromGroup } from "../controllers/teacherController";
import { checkRole } from "../middlewares/auth";

const router = Router();

router.get("/groups/:teacher_id", checkRole("teacher"), getMyGroups);
router.post("/add-student", checkRole("teacher"), addStudentToGroup);
router.delete("/remove-student/:student_id", checkRole("teacher"), removeStudentFromGroup);

export default router;
