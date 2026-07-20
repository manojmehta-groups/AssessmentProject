const router = require("express").Router();
const categoryController = require("../controllers/categoryController");
const auth = require("../middlewares/authMiddleware");

router.use(auth);

router.post("/create", categoryController.create);
router.get("/list", categoryController.getAll);
router.get("/:id", categoryController.getById);
router.put("/:id", categoryController.update);
router.delete("/:id", categoryController.remove);

module.exports = router;
