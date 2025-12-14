import { DataTypes, Model } from "sequelize";
import { sequelize } from "../lib/db";

export class Group extends Model {
  id!: number;
  group_name!: string;
  teacher_id!: number;
}

Group.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  group_name: { type: DataTypes.STRING, allowNull: false },
  teacher_id: { type: DataTypes.INTEGER, allowNull: false }
}, { sequelize, modelName: "group" });
