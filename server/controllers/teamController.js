// server/controllers/teamController.js
const { Team, Player } = require("../models");

exports.createTeam = async (req, res) => {
  try {
    const team = await Team.create({ ...req.body, captain_id: req.user.id });
    res.status(201).json(team);
  } catch (error) {
    res.status(400).json({ message: "Dữ liệu không hợp lệ" });
  }
};

exports.addPlayerToTeam = async (req, res) => {
  try {
    const { team_id } = req.params;
    const { player_name, jersey_number, position, user_id } = req.body;
    const player = await Player.create({
      team_id: parseInt(team_id),
      player_name,
      jersey_number,
      position,
      user_id,
    });
    res.status(201).json(player);
  } catch (error) {
    res.status(400).json({ message: "Dữ liệu không hợp lệ" });
  }
};
