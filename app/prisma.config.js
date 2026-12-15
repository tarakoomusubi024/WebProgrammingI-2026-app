// .envファイルから環境変数を読み込む
require("dotenv/config");

// Prismaの設定に必要な関数を読み込む
const { defineConfig } = require("prisma/config");

module.exports = defineConfig({

  // データベースの設計図の場所
  schema: "prisma/schema.prisma",

  // マイグレーションファイルの保存場所
  migrations: {
    path: "prisma/migrations",
  },

  // データベースへの接続設定
  datasource: {
    url: process.env.DATABASE_URL,
  },

});