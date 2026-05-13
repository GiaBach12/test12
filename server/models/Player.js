// server/models/Player.js
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Player = sequelize.define(
  "Player",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    team_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "teams", key: "id" },
    },
    user_id: {
      type: DataTypes.INTEGER,
      references: { model: "users", key: "id" },
    },
    player_name: { type: DataTypes.STRING, allowNull: false },
    jersey_number: { type: DataTypes.INTEGER },
    position: { type: DataTypes.STRING },
  },
  { tableName: "players", timestamps: false },
);

module.exports = Player;
