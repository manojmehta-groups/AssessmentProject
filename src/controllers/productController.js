const productService = require("../services/productService");

const create = async (req, res) => {
  try {
    const { name, price, quantity, sku, category_id } = req.body;

    if (!name || !price || quantity === undefined || !sku || !category_id) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const data = await productService.create(req.user.id, req.body);
    return res.status(201).json({ success: true, message: "Product created", data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getAll = async (req, res) => {
  try {
    const data = await productService.getAll(req.user.id, req.query);
    return res.status(200).json({ success: true,message:"All Product List  Fatche", data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await productService.getById(req.user.id, req.params.id);
    return res.status(200).json({ success: true,message:"Product fatche by Id", data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await productService.update(req.user.id, req.params.id, req.body);
    return res.status(200).json({ success: true, message: "Product updated", data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const remove = async (req, res) => {
  try {
   const data = await productService.remove(req.user.id, req.params.id);
    return res.status(200).json({ success: true, message: "Product deleted",data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

module.exports = { create, getAll, getById, update, remove };
