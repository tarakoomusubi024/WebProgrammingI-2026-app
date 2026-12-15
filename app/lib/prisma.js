// .envファイルから環境変数を読み込む
require("dotenv/config");

// Prisma ClientとPostgreSQL用のアダプターを読み込む
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

// PostgreSQLへの接続設定
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

// Prisma Clientを作成する
const prisma = new PrismaClient({
  adapter,
});

// 他のファイルからPrismaを利用できるようにする
module.exports = prisma;