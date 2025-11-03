const foodModel = require("../models/food.model");
const { v4: uuid } = require("uuid");
const storageServices = require("../services/storage.service");
const likeModel = require("../models/likes.model");
const saveModel = require("../models/save.model");

async function createFood(req, res) {
  const fileUploadResult = await storageServices.uploadFile(
    req.file.buffer,
    uuid()
  );

  const foodItem = await foodModel.create({
    foodName: req.body.foodName,
    description: req.body.description,
    video: fileUploadResult.url,
    foodPartner: req.foodPartner._id,
  });
  res.status(201).json({
    message: "food created successfully",
    food: foodItem,
  });
}

async function getFoodItems(req, res) {
  const foodItem = await foodModel.find({});
  res.status(200).json({
    message: "food itme fetched successfully",
    foodItem,
  });
}

async function likeFood(req, res) {

  // --- FIX 1: Add a try...catch block for error handling ---
  try {
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadyLiked = await likeModel.findOne({
      user: user._id,
      food: foodId,
    });

    if (isAlreadyLiked) {
      
      // --- UNLIKE LOGIC ---
      await likeModel.deleteOne({ _id: isAlreadyLiked._id });
      await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: -1 } });

      // --- FIX 2: Send a consistent response with the new state ---
      return res.status(200).json({
        message: "Food unliked successfully",
        like: false, // Tell the frontend the item is no longer liked
      });
    } else {
      // --- LIKE LOGIC ---
      await likeModel.create({
        user: user._id,
        food: foodId,
      });
      await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: 1 } });

      // --- FIX 3: Send a consistent response with the new state ---
      return res.status(200).json({
        message: "Food liked successfully",
        like: true, // Tell the frontend the item is now liked
      });
    }
  } catch (error) {
    // This will prevent your server from crashing on a database error
    return res.status(500).json({
      message: "Server error while updating like status",
      error: error.message,
    });
  }
}

async function saveFood(req, res) {
  const { foodId } = req.body;
  const user = req.user;

  const isAlreadySaved = await saveModel.findOne({
    user: user._id,
    food: foodId,
  });

  if (isAlreadySaved) {
    await saveModel.deleteOne({
      user: user._id,
      food: foodId,
    });

    await foodModel.findByIdAndUpdate(foodId, {
      $inc: { savesCount: -1 },
    });

    return res.status(200).json({
      message: "Food unsaved successfully",
    });
  }

  const save = await saveModel.create({
    user: user._id,
    food: foodId,
  });

  await foodModel.findByIdAndUpdate(foodId, {
    $inc: { savesCount: 1 },
  });

  res.status(201).json({
    message: "Food saved successfully",
    save,
  });
}

async function getSaveFood(req, res) {
  const user = req.user;

  const savedFoods = await saveModel.find({ user: user._id }).populate("food");

  if (!savedFoods || savedFoods.length === 0) {
    return res.status(404).json({ message: "No saved foods found" });
  }

  res.status(200).json({
    message: "Saved foods retrieved successfully",
    savedFoods,
  });
}

module.exports = {
  createFood,
  getFoodItems,
  likeFood,
  saveFood,
  getSaveFood,
};
