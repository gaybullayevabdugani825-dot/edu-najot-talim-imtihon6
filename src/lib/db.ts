import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

export const sequelize = new Sequelize(process.env.DATABASE_URL || "postgres://user:pass@localhost:5432/school_db", {
  dialect: "postgres",
  logging: false,
});
