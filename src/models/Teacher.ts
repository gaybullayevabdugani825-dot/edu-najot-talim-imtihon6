import { DataTypes, Model } from "sequelize";
import { sequelize } from "../lib/db";

export class Teacher extends Model {
  id!: number;
  name!: string;
  email!: string;
}

Teacher.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true }
}, { sequelize, modelName: "teacher" });
