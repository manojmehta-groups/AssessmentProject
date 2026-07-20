const productRepo = require("../repositories/productRepository");
const categoryRepo = require("../repositories/categoryRepository");

const create = async (userId, body) => {
  const category = await categoryRepo.findByIdAndUser(body.category_id, userId);
  if (!category) {
    throw { statusCode: 404, message: "Category not found or not yours" };
  }

  return await productRepo.create({
    name: body.name,
    description: body.description,
    price: body.price,
    quantity: body.quantity,
    sku: body.sku,
    category_id: body.category_id,
    status: body.status || "active",
    user_id: userId,
  });
};

const getAll = async (userId, query) => {
  return await productRepo.findAllByUser(userId, query);
};

const getById = async (userId, id) => {
  const product = await productRepo.findByIdAndUser(id, userId);
  if (!product) {
    throw { statusCode: 404, message: "Product not found" };
  }
  return product;
};

const update = async (userId, id, body) => {
  const product = await productRepo.findByIdAndUser(id, userId);
  if (!product) {
    throw { statusCode: 404, message: "Product not found" };
  }

  
  if (body.category_id && body.category_id !== product.category_id) {
    const category = await categoryRepo.findByIdAndUser(body.category_id, userId);
    if (!category) {
      throw { statusCode: 404, message: "Category not found or not yours" };
    }
  }

  return await productRepo.updateProduct(product, body);
};

const remove = async (userId, id) => {
  const product = await productRepo.findByIdAndUser(id, userId);
  if (!product) {
    throw { statusCode: 404, message: "Product not found" };
  }
  await productRepo.deleteProduct(product);
};

module.exports = { create, getAll, getById, update, remove };

