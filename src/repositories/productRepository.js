const { Op } = require("sequelize");
const { Product, Category } = require("../models");

const create = async (data) => {
  return await Product.create(data);
};

const findAllByUser = async (userId, query) => {
  const { search, status, category_id, page = 1, limit = 10 } = query;
  const where = { user_id: userId };

  if (search) {
    where[Op.or] = [
      { name: { [Op.iLike]: `%${search}%` } },
      { description: { [Op.iLike]: `%${search}%` } },
      { sku: { [Op.iLike]: `%${search}%` } },
    ];
  }

  if (status) {
    where.status = status;
  }

  if (category_id) {
    where.category_id = category_id;
  }

  const offset = (page - 1) * limit;

  const { count, rows } = await Product.findAndCountAll({
    where,
    include: [{ model: Category, as: "category", attributes: ["id", "name"] }],
    limit: parseInt(limit),
    offset,
    order: [["created_at", "DESC"]],
  });

  return {
    products: rows,
    total: count,
    page: parseInt(page),
    limit: parseInt(limit),
  };
};

const findByIdAndUser = async (id, userId) => {
  return await Product.findOne({
    where: { id, user_id: userId },
    include: [{ model: Category, as: "category", attributes: ["id", "name"] }],
  });
};

const updateProduct = async (product, data) => {
  return await product.update(data);
};

const deleteProduct = async (product) => {
  return await product.destroy();
};

module.exports = { create, findAllByUser, findByIdAndUser, updateProduct, deleteProduct };
