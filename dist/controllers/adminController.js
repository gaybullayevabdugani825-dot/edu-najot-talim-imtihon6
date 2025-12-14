"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createStudent = exports.createGroup = exports.deleteTeacher = exports.createTeacher = void 0;
const Teacher_1 = require("../models/Teacher");
const Students_1 = require("../models/Students");
const Group_1 = require("../models/Group");
const createTeacher = async (req, res) => {
    const { name, email } = req.body;
    const teacher = await Teacher_1.Teacher.create({ name, email });
    res.status(201).json(teacher);
};
exports.createTeacher = createTeacher;
const deleteTeacher = async (req, res) => {
    const { id } = req.params;
    await Teacher_1.Teacher.destroy({ where: { id } });
    res.status(200).json({ message: "Teacher deleted" });
};
exports.deleteTeacher = deleteTeacher;
const createGroup = async (req, res) => {
    const { group_name, teacher_id } = req.body;
    const group = await Group_1.Group.create({ group_name, teacher_id });
    res.status(201).json(group);
};
exports.createGroup = createGroup;
const createStudent = async (req, res) => {
    const { name, email, group_id } = req.body;
    const student = await Students_1.Student.create({ name, email, group_id });
    res.status(201).json(student);
};
exports.createStudent = createStudent;
