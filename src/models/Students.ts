import { DataTypes, Model } from "sequelize";
import { sequelize } from "../lib/db";

export class Student extends Model {
  id!: number;
  name!: string;
  email!: string;
  group_id!: number;
}

Student.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  group_id: { type: DataTypes.INTEGER, allowNull: false }
}, { sequelize, modelName: "student" });
