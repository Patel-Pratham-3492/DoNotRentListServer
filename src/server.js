const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/connect");
const path = require("path");

dotenv.config({ path: path.resolve(__dirname, "../.env") });

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/donotrent", require("./routes/doNotRent.routes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
