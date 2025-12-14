import { Request, Response } from "express-serve-static-core";
import { Group } from "../models/Group";
import { Student } from "../models/Students";

export const getMyGroup = async (req: Request, res: Response) => {
  const student_id = Number(req.params.student_id);
  const student = await Student.findByPk(student_id);
  if (!student) return res.status(404).json({ message: "Student not found" });

  const group = await Group.findByPk(student.group_id);
  res.status(200).json(group);
};
