// server/routes/index.js
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const leagueController = require("../controllers/leagueController");
const teamController = require("../controllers/teamController");
const matchController = require("../controllers/matchController");
const authMiddleware = require("../middleware/auth");

// Public routes
router.post("/auth/register", authController.register);
router.post("/auth/login", authController.login);
router.get("/leagues", leagueController.getAllLeagues);

// Protected routes (yêu cầu đăng nhập)
router.post("/leagues", authMiddleware, leagueController.createLeague);
router.get("/leagues/:id", leagueController.getLeagueById);
router.put("/leagues/:id", authMiddleware, leagueController.updateLeague);
router.post("/teams", authMiddleware, teamController.createTeam);
router.post(
  "/teams/:team_id/players",
  authMiddleware,
  teamController.addPlayerToTeam,
);
router.post("/matches", authMiddleware, matchController.createMatch);
router.put(
  "/matches/:match_id/score",
  authMiddleware,
  matchController.updateScore,
);

module.exports = router;
