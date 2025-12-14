"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const studentController_1 = require("../controllers/studentController");
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
router.get("/my-group/:student_id", (0, auth_1.checkRole)("student"), studentController_1.getMyGroup);
exports.default = router;
