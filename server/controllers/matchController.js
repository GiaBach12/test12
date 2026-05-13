// server/controllers/matchController.js
const { Match, Team } = require("../models");

exports.createMatch = async (req, res) => {
  try {
    const match = await Match.create(req.body);
    res.status(201).json(match);
  } catch (error) {
    res.status(400).json({ message: "Dữ liệu không hợp lệ" });
  }
};

exports.updateScore = async (req, res) => {
  try {
    const { match_id } = req.params;
    const { home_score, away_score } = req.body;
    const match = await Match.findByPk(match_id);
    if (!match)
      return res.status(404).json({ message: "Không tìm thấy trận đấu" });

    match.home_score = home_score;
    match.away_score = away_score;
    match.status = "finished";
    await match.save();
    // Logic cập nhật bảng xếp hạng sẽ được thêm ở phần nâng cao
    res.json(match);
  } catch (error) {
    res.status(400).json({ message: "Lỗi cập nhật tỉ số" });
  }
};
