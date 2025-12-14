"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeStudentFromGroup = exports.addStudentToGroup = exports.getMyGroups = void 0;
const Group_1 = require("../models/Group");
const Students_1 = require("../models/Students");
const getMyGroups = async (req, res) => {
    const teacher_id = Number(req.params.teacher_id);
    const groups = await Group_1.Group.findAll({ where: { teacher_id } });
    res.status(200).json(groups);
};
exports.getMyGroups = getMyGroups;
const addStudentToGroup = async (req, res) => {
    const { group_id, name, email } = req.body;
    const student = await Students_1.Student.create({ name, email, group_id });
    res.status(201).json(student);
};
exports.addStudentToGroup = addStudentToGroup;
const removeStudentFromGroup = async (req, res) => {
    const { student_id } = req.params;
    await Students_1.Student.destroy({ where: { id: student_id } });
    res.status(200).json({ message: "Student removed from group" });
};
exports.removeStudentFromGroup = removeStudentFromGroup;
