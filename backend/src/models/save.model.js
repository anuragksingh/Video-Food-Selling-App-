const mongoose = require("mongoose");

const saveFood = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      require: true,
    },
    food: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "food",
      require: true,
    },
  },
  {
    timestamps: true,
  }
);

const saveModel = mongoose.model("save", saveFood);
module.exports = saveModel;
