import { Request, Response } from "express-serve-static-core";
import { Teacher } from "../models/Teacher";
import { Student } from "../models/Students";
import { Group } from "../models/Group";

export const createTeacher = async (req: Request, res: Response) => {
  const { name, email } = req.body;
  const teacher = await Teacher.create({ name, email });
  res.status(201).json(teacher);
};

export const deleteTeacher = async (req: Request, res: Response) => {
  const { id } = req.params;
  await Teacher.destroy({ where: { id } });
  res.status(200).json({ message: "Teacher deleted" });
};

export const createGroup = async (req: Request, res: Response) => {
  const { group_name, teacher_id } = req.body;
  const group = await Group.create({ group_name, teacher_id });
  res.status(201).json(group);
};

export const createStudent = async (req: Request, res: Response) => {
  const { name, email, group_id } = req.body;
  const student = await Student.create({ name, email, group_id });
  res.status(201).json(student);
};
export const deleteStudent = async (req: Request, res: Response) => {
  const { id } = req.params;
  await Student.destroy({ where: { id } });
  res.status(200).json({ message: "Student deleted" });
};