import { Request, Response } from "express-serve-static-core";
import { Group } from "../models/Group";
import { Student } from "../models/Students";

export const getMyGroups = async (req: Request, res: Response) => {
  const teacher_id = Number(req.params.teacher_id);
  const groups = await Group.findAll({ where: { teacher_id } });
  res.status(200).json(groups);
};

export const addStudentToGroup = async (req: Request, res: Response) => {
  const { group_id, name, email } = req.body;
  const student = await Student.create({ name, email, group_id });
  res.status(201).json(student);
};

export const removeStudentFromGroup = async (req: Request, res: Response) => {
  const { student_id } = req.params;
  await Student.destroy({ where: { id: student_id } });
  res.status(200).json({ message: "Student removed from group" });
};
