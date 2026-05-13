// server/models/League.js
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const League = sequelize.define(
  "League",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    sport_type: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    start_date: { type: DataTypes.DATE, allowNull: false },
    end_date: { type: DataTypes.DATE },
    format: {
      type: DataTypes.ENUM("league", "knockout", "group_knockout"),
      defaultValue: "league",
    },
    status: {
      type: DataTypes.ENUM("upcoming", "ongoing", "completed", "cancelled"),
      defaultValue: "upcoming",
    },
    organizer_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "users", key: "id" },
    },
  },
  { tableName: "leagues", timestamps: false },
);

module.exports = League;
