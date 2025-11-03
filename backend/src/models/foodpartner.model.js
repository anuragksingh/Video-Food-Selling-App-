const mongoose = require("mongoose");

const foodpartnerSchema = new mongoose.Schema(
  {
    businessName: {
      type: String,
      require: true,
    },
    contactName: {
      type: String,
      require: true,
    },
    number: {
      type: Number,
      require: true,
    },
    address: {
      type: String,
      require: true,
    },
    email: {
      type: String,
      require: true,
      unique: true,
    },
    password: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const foodpartnerModel = mongoose.model("foodPartner", foodpartnerSchema);
module.exports = foodpartnerModel;
