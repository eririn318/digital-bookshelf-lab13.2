// For schema
// calling mongoose
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    //if you don't specify, default is false
    required: true,
    trim: true,
  },
  //required -> need to use to POST {"author": ""} in POSTMAN
  author: {
    type: String,
    required: true,
    trim: true,
  },
  isbn: {
    type: String,
    unique: true,
  },
  publishDate: {
    type: Date,
  },
  inStock: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model("Book", bookSchema);

// title: A String, which is required.
// author: A String, which is required.
// isbn: A String, which must be unique.
// publishedDate: A Date.
// inStock: A Boolean, with a default value of true.
