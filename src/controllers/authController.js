const authService = require("../services/authService");

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const result = await authService.register({ name, email, password });
    return res.status(201).json({ success: true, message: "User created", data: result })

  } catch (err) {
    console.log(err);
    return res.status(err.statusCode || 500).json({ success: false, message: err.message })
  }
}

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login({ email, password });
    return res.status(200).json({ success: true, message: "User logged in", data: result })

  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
}


const getProfile = async (req, res) => {
  try {
    const result = await authService.getProfile(req.user.id);
    return res.status(200).json({ success: true,message:"user profile fetched successfully", data: result });

  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
}
module.exports = { register, login, getProfile };