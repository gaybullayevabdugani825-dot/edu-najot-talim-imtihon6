"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Group_1 = require("../models/Group");
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
// Hamma guruhlarni ko'rish (Admin yoki Teacher)
router.get("/", (0, auth_1.checkRole)("admin"), async (req, res) => {
    const groups = await Group_1.Group.findAll();
    res.status(200).json(groups);
});
// Guruhni yangilash (Admin)
router.put("/:id", (0, auth_1.checkRole)("admin"), async (req, res) => {
    const { id } = req.params;
    const { group_name, teacher_id } = req.body;
    const group = await Group_1.Group.findByPk(id);
    if (!group)
        return res.status(404).json({ message: "Group not found" });
    group.group_name = group_name || group.group_name;
    group.teacher_id = teacher_id || group.teacher_id;
    await group.save();
    res.status(200).json(group);
});
// Guruhni o'chirish (Admin)
router.delete("/:id", (0, auth_1.checkRole)("admin"), async (req, res) => {
    const { id } = req.params;
    await Group_1.Group.destroy({ where: { id } });
    res.status(200).json({ message: "Group deleted" });
});
exports.default = router;
