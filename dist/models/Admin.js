"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../lib/db");
class Admin extends sequelize_1.Model {
    id;
    name;
    email;
    password;
}
exports.Admin = Admin;
Admin.init({
    id: { type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: sequelize_1.DataTypes.STRING, allowNull: false },
    email: { type: sequelize_1.DataTypes.STRING, allowNull: false, unique: true },
    password: { type: sequelize_1.DataTypes.STRING, allowNull: false }
}, { sequelize: db_1.sequelize, modelName: "admin" });
