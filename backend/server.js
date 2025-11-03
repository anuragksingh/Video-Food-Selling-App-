const app = require("./src/app");
const mongoose = require("./src/db/db");
require("dotenv").config();
const PORT = 3000;

mongoose();

app.listen(PORT, () => {
  console.log(`server is running ${PORT}`);
});
