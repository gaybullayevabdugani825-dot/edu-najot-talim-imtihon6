import { Router } from "express";
import { Group } from "../models/Group";
import { checkRole } from "../middlewares/auth";

const router = Router();

// Hamma guruhlarni ko'rish (Admin yoki Teacher)
router.get("/", checkRole("admin"), async (req, res) => {
  const groups = await Group.findAll();
  res.status(200).json(groups);
});

// Guruhni yangilash (Admin)
router.put("/:id", checkRole("admin"), async (req, res) => {
  const { id } = req.params;
  const { group_name, teacher_id } = req.body;
  const group = await Group.findByPk(id);
  if (!group) return res.status(404).json({ message: "Group not found" });

  group.group_name = group_name || group.group_name;
  group.teacher_id = teacher_id || group.teacher_id;
  await group.save();

  res.status(200).json(group);
});

// Guruhni o'chirish (Admin)
router.delete("/:id", checkRole("admin"), async (req, res) => {
  const { id } = req.params;
  await Group.destroy({ where: { id } });
  res.status(200).json({ message: "Group deleted" });
});

export default router;
