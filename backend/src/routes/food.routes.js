const express = require("express");
const router = express.Router();
const foodController = require("../controllers/food.controller");
const authMiddleware = require("../middleware/auth.middleware");
const multer = require("multer");

const uploads = multer({
  storage: multer.memoryStorage(),
});

// /api/food/
router.post(
  "/",
  authMiddleware.authFoodPartnerMiddleware,
  uploads.single("video"),
  foodController.createFood
);

router.get("/", authMiddleware.authUserMiddleware, foodController.getFoodItems);

// /like
router.post(
  "/like",
  authMiddleware.authUserMiddleware,
  foodController.likeFood
);

// /save
router.post(
  "/save",
  authMiddleware.authUserMiddleware,
  foodController.saveFood
);

// /save 
router.get('/save',
    authMiddleware.authUserMiddleware,
    foodController.getSaveFood
)


module.exports = router;
