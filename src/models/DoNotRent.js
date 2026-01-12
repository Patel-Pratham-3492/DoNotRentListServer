const mongoose = require("mongoose");

const doNotRentSchema = new mongoose.Schema(
  {
    Name: {
      type: String,
      required: true,
    },
    ID: {
      type: String,
      required: false,
      default: null
    }
  },
  { collection: "DONOTRENTLIST" }
);

module.exports = mongoose.model("DoNotRent", doNotRentSchema);
