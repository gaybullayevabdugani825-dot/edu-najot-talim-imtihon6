"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Group = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../lib/db");
class Group extends sequelize_1.Model {
    id;
    group_name;
    teacher_id;
}
exports.Group = Group;
Group.init({
    id: { type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    group_name: { type: sequelize_1.DataTypes.STRING, allowNull: false },
    teacher_id: { type: sequelize_1.DataTypes.INTEGER, allowNull: false }
}, { sequelize: db_1.sequelize, modelName: "group" });
