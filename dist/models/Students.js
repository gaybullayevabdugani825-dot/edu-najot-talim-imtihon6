"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../lib/db");
class Student extends sequelize_1.Model {
    id;
    name;
    email;
    group_id;
}
exports.Student = Student;
Student.init({
    id: { type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: sequelize_1.DataTypes.STRING, allowNull: false },
    email: { type: sequelize_1.DataTypes.STRING, allowNull: false, unique: true },
    group_id: { type: sequelize_1.DataTypes.INTEGER, allowNull: false }
}, { sequelize: db_1.sequelize, modelName: "student" });
