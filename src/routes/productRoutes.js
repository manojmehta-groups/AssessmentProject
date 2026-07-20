const router = require("express").Router();
const productController = require("../controllers/productController");
const auth = require("../middlewares/authMiddleware");

router.use(auth);
 
router.post("/create", productController.create);
router.get("/list", productController.getAll);
router.get("/:id", productController.getById);
router.put("/:id", productController.update);
router.delete("/:id", productController.remove);

module.exports = router;
    