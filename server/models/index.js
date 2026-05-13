// server/models/index.js
const User = require("./User");
const League = require("./League");
const Team = require("./Team");
const Player = require("./Player");
const Match = require("./Match");

// Quan hệ
User.hasMany(League, { foreignKey: "organizer_id", as: "organizedLeagues" });
League.belongsTo(User, { foreignKey: "organizer_id", as: "organizer" });

League.belongsToMany(Team, {
  through: "league_teams",
  foreignKey: "league_id",
  timestamps: false,
});
Team.belongsToMany(League, {
  through: "league_teams",
  foreignKey: "team_id",
  timestamps: false,
});

Team.hasMany(Player, { foreignKey: "team_id", as: "players" });
Player.belongsTo(Team, { foreignKey: "team_id", as: "team" });

User.hasMany(Player, { foreignKey: "user_id" });
Player.belongsTo(User, { foreignKey: "user_id" });

Team.hasMany(Match, { foreignKey: "home_team_id", as: "homeMatches" });
Team.hasMany(Match, { foreignKey: "away_team_id", as: "awayMatches" });
Match.belongsTo(Team, { foreignKey: "home_team_id", as: "homeTeam" });
Match.belongsTo(Team, { foreignKey: "away_team_id", as: "awayTeam" });

League.hasMany(Match, { foreignKey: "league_id", as: "matches" });
Match.belongsTo(League, { foreignKey: "league_id", as: "league" });

module.exports = { User, League, Team, Player, Match };
