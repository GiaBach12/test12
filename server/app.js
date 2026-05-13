// server/app.js
const express = require("express");
const cors = require("cors");
const { sequelize, connectDB } = require("./config/database");
const routes = require("./routes");
require("dotenv").config();

// Import các model để đảm bảo khởi tạo đúng thứ tự
const { User, League, Team, Player, Match } = require("./models");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", routes);

const PORT = process.env.PORT || 5000;

// Hàm đồng bộ database theo thứ tự
const syncDatabase = async () => {
  try {
    // Tạo bảng không có khóa ngoại trước
    await User.sync({ alter: true });
    console.log("✅ Đã đồng bộ bảng users");

    // Sau đó mới đến các bảng phụ thuộc
    await League.sync({ alter: true });
    console.log("✅ Đã đồng bộ bảng leagues");

    await Team.sync({ alter: true });
    console.log("✅ Đã đồng bộ bảng teams");

    await Player.sync({ alter: true });
    console.log("✅ Đã đồng bộ bảng players");

    await Match.sync({ alter: true });
    console.log("✅ Đã đồng bộ bảng matches");

    console.log("✅ Đồng bộ database thành công.");
  } catch (error) {
    console.error("❌ Lỗi đồng bộ database:", error);
    process.exit(1);
  }
};

// Khởi động server sau khi kết nối và đồng bộ
connectDB().then(async () => {
  await syncDatabase();
  app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy trên cổng ${PORT}`);
  });
});
