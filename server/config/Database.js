// server/config/database.js
const { Sequelize } = require("sequelize");
require("dotenv").config(); // tự động lấy .env trong cùng thư mục

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Kết nối MySQL thành công.");
  } catch (error) {
    console.error("❌ Không thể kết nối MySQL:", error);
  }
};

module.exports = { sequelize, connectDB };
