const categoryRepo = require("../repositories/categoryRepository");

const create = async (userId, body) => {
  return await categoryRepo.create({
    name: body.name,
    description: body.description,
    status: body.status || "active",
    user_id: userId,
  });
};

const getAll = async (userId, query) => {
  return await categoryRepo.findAllByUser(userId, query);
};

const getById = async (userId, id) => {
  const category = await categoryRepo.findByIdAndUser(id, userId);
  if (!category) {
    throw { statusCode: 404, message: "Category not found" };
  }
  return category;
};

const update = async (userId, id, body) => {
  const category = await categoryRepo.findByIdAndUser(id, userId);
  if (!category) {
    throw { statusCode: 404, message: "Category not found" };
  }
  return await categoryRepo.updateCategory(category, body);
};

const remove = async (userId, id) => {
  const category = await categoryRepo.findByIdAndUser(id, userId);
  if (!category) {
    throw { statusCode: 404, message: "Category not found" };
  }
  await categoryRepo.deleteCategory(category);
};

module.exports = { create, getAll, getById, update, remove };
