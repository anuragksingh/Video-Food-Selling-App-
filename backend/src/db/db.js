let mongoose = require("mongoose");

function connectDB() {
  mongoose
    .connect(
     process.env.MONGO_URI
    )
    .then(() => {
      console.log("Mongodb Conneted Successfully");
    })
    .catch((error) => {
      console.error("Mongodb error say :-", error);
    });
}

module.exports = connectDB;
