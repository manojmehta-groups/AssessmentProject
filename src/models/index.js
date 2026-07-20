const { Sequelize } = require("sequelize");
const config = require("../config/database");

const env = process.env.NODE_ENV || "development";
const dbConfig = config[env];

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging,
  }
);


const User = require("./User")(sequelize, Sequelize.DataTypes);
const Category = require("./Category")(sequelize, Sequelize.DataTypes);
const Product = require("./Product")(sequelize, Sequelize.DataTypes);


User.hasMany(Category, { foreignKey: "user_id", as: "categories" });
Category.belongsTo(User, { foreignKey: "user_id", as: "user" });

User.hasMany(Product, { foreignKey: "user_id", as: "products" });
Product.belongsTo(User, { foreignKey: "user_id", as: "user" });

Category.hasMany(Product, { foreignKey: "category_id", as: "products" });
Product.belongsTo(Category, { foreignKey: "category_id", as: "category" });

module.exports = { sequelize, User, Category, Product };
