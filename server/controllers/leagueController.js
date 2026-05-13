// server/controllers/leagueController.js
const { League, Team } = require("../models");

exports.createLeague = async (req, res) => {
  try {
    const { name, sport_type, start_date, format } = req.body;
    const league = await League.create({
      ...req.body,
      organizer_id: req.user.id,
    });
    res.status(201).json(league);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Dữ liệu không hợp lệ", error: error.message });
  }
};

exports.getAllLeagues = async (req, res) => {
  try {
    const leagues = await League.findAll({ include: [{ model: Team }] });
    res.json(leagues);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

exports.getLeagueById = async (req, res) => {
  try {
    const league = await League.findByPk(req.params.id, {
      include: [{ model: Team, through: { attributes: [] } }],
    });
    if (!league)
      return res.status(404).json({ message: "Không tìm thấy giải đấu" });
    res.json(league);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

exports.updateLeague = async (req, res) => {
  try {
    const league = await League.findByPk(req.params.id);
    if (!league)
      return res.status(404).json({ message: "Không tìm thấy giải đấu" });

    if (league.organizer_id !== req.user.id && req.user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "Bạn không có quyền chỉnh sửa giải đấu này" });
    }

    await league.update(req.body);
    res.json(league);
  } catch (error) {
    res.status(400).json({ message: "Lỗi cập nhật", error: error.message });
  }
};
