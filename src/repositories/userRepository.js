const { User } = require("../models");

const findByEmail = async (email) => {
  return await User.findOne({ where: { email } });
};

const findById = async (id) => {
  return await User.findByPk(id, {
    attributes: ["id", "name", "email", "created_at", "updated_at"],
  });
};

const createUser = async (data) => {
  return await User.create(data);
};

module.exports = { findByEmail, findById, createUser };
