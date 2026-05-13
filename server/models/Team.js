// server/models/Team.js
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Team = sequelize.define(
  "Team",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    logo_url: { type: DataTypes.STRING },
    captain_id: {
      type: DataTypes.INTEGER,
      references: { model: "users", key: "id" },
    },
  },
  { tableName: "teams", timestamps: false },
);

module.exports = Team;
