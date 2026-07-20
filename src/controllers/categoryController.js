const categoryService = require("../services/categoryService");

const create = async (req, res) => {
  try {
    if (!req.body.name) {
      return res.status(400).json({ success: false, message: "Category name is required" });
    }

    const data = await categoryService.create(req.user.id, req.body);
    return res.status(201).json({ success: true, message: "Category created", data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getAll = async (req, res) => {
  try {
    const data = await categoryService.getAll(req.user.id, req.query);
    return res.status(200).json({ success: true,message:"fatch all Categories List", data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await categoryService.getById(req.user.id, req.params.id);
    return res.status(200).json({ success: true,message:"find By Id Categories", data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await categoryService.update(req.user.id, req.params.id, req.body);
    return res.status(200).json({ success: true, message: "Category updated", data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const data = await categoryService.remove(req.user.id, req.params.id);
    return res.status(200).json({ success: true, message: "Category deleted", data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

module.exports = { create, getAll, getById, update, remove };
