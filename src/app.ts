import express from "express";
import bodyParser from "body-parser";
import adminRoutes from "./routes/admin";
import teacherRoutes from "./routes/teacher";
import studentRoutes from "./routes/student";
import groupRoutes from "./routes/group";

const app = express();
app.use(bodyParser.json());

app.use("/admin", adminRoutes);
app.use("/teacher", teacherRoutes);
app.use("/student", studentRoutes);
app.use("/group", groupRoutes);

export default app;





