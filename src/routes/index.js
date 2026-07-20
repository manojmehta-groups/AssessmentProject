const router = require("express").Router();

router.use("/auth", require("./authRoutes"));
router.use("/categories", require("./categoryRoutes"));
router.use("/products", require("./productRoutes"));

module.exports = router;
