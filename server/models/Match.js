// server/models/Match.js
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Match = sequelize.define(
  "Match",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    league_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "leagues", key: "id" },
    },
    home_team_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "teams", key: "id" },
    },
    away_team_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "teams", key: "id" },
    },
    match_date: { type: DataTypes.DATE, allowNull: false },
    venue: { type: DataTypes.STRING },
    home_score: { type: DataTypes.INTEGER, defaultValue: 0 },
    away_score: { type: DataTypes.INTEGER, defaultValue: 0 },
    status: {
      type: DataTypes.ENUM("scheduled", "live", "finished"),
      defaultValue: "scheduled",
    },
    round: { type: DataTypes.STRING },
  },
  { tableName: "matches", timestamps: false },
);

module.exports = Match;
