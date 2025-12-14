"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const admin_1 = __importDefault(require("./routes/admin"));
const teacher_1 = __importDefault(require("./routes/teacher"));
const student_1 = __importDefault(require("./routes/student"));
const group_1 = __importDefault(require("./routes/group"));
const app = (0, express_1.default)();
app.use(body_parser_1.default.json());
app.use("/admin", admin_1.default);
app.use("/teacher", teacher_1.default);
app.use("/student", student_1.default);
app.use("/group", group_1.default);
exports.default = app;
