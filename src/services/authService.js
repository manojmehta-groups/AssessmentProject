const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userRepo = require("../repositories/userRepository");
const { jwtSecret, jwtExpiresIn } = require("../config/auth");

const register = async ({ name, email, password }) => {
  const existing = await userRepo.findByEmail(email);
  if (existing) {
    throw { statusCode: 409, message: "Email already registered" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await userRepo.createUser({ name, email, password: hashedPassword });

  return {
    user: { id: user.id, name: user.name, email: user.email },
  };
};




const login = async ({ email, password }) => {
  const user = await userRepo.findByEmail(email);
  if (!user) {
    throw { statusCode: 401, message: "Invalid email or password" };
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw { statusCode: 401, message: "Invalid email or password" };
  }

  const token = jwt.sign({ id: user.id, email: user.email }, jwtSecret, {
    expiresIn: jwtExpiresIn,
  });

  return {
    user: { id: user.id, name: user.name, email: user.email },
    token,
  };
};

const getProfile = async (userId) => {
  const user = await userRepo.findById(userId);
  if (!user) {
    throw { statusCode: 404, message: "User not found" };
  }
  return user;
};

module.exports = { register, login, getProfile };
