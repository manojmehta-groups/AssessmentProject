const { Op } = require("sequelize");
const { Category } = require("../models");

const create = async (data) => {
  return await Category.create(data);
};

const findAllByUser = async (userId, query) => {
  const { search, status, page = 1, limit = 10 } = query;
  const where = { user_id: userId };

  if (search) {
    where[Op.or] = [
      { name: { [Op.iLike]: `%${search}%` } },
      { description: { [Op.iLike]: `%${search}%` } },
    ];
  }

  if (status) {
    where.status = status;
  }

  const offset = (page - 1) * limit;

  const { count, rows } = await Category.findAndCountAll({
    where,
    limit: parseInt(limit),
    offset,
    order: [["created_at", "DESC"]],
  });

  return {
    categories: rows,
    total: count,
    page: parseInt(page),
    limit: parseInt(limit),
  };
};

const findByIdAndUser = async (id, userId) => {
  return await Category.findOne({ where: { id, user_id: userId } });
};

const updateCategory = async (category, data) => {
  return await category.update(data);
};

const deleteCategory = async (category) => {
  return await category.destroy();
};

module.exports = { create, findAllByUser, findByIdAndUser, updateCategory, deleteCategory };
