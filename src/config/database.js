require("dotenv").config();

module.exports = {
  development: {
    username: process.env.POSTGRESQL_USER || "postgres",
    password: process.env.POSTGRESQL_PASSWORD || null,
    database: process.env.POSTGRESQL_DB || "TASk",
    host: process.env.POSTGRESQL_HOST || "LOCALHOST",
    port: process.env.POSTGRESQL_PORT || 5432,
    dialect: "postgres",
    logging: false,
  },
};
