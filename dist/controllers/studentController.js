"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMyGroup = void 0;
const Group_1 = require("../models/Group");
const Students_1 = require("../models/Students");
const getMyGroup = async (req, res) => {
    const student_id = Number(req.params.student_id);
    const student = await Students_1.Student.findByPk(student_id);
    if (!student)
        return res.status(404).json({ message: "Student not found" });
    const group = await Group_1.Group.findByPk(student.group_id);
    res.status(200).json(group);
};
exports.getMyGroup = getMyGroup;
