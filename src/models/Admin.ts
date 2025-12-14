import { DataTypes, Model } from "sequelize";
import { sequelize } from "../lib/db";

export class Admin extends Model {
  id!: number;
  name!: string;
  email!: string;
  password!: string;
}

Admin.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false }
}, { sequelize, modelName: "admin" });

