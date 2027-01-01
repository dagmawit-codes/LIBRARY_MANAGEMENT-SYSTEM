const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true },
    author: {
      type: String,
      required: [true, "Author is required"],
      trim: true,
    },
    ISBN: {
      type: String,
      required: [true, "ISBN is required"],
      unique: true,
      trim: true,
    },
    publishedYear: {
      type: Number,
      required: [true, "Published year is required"],
      min: [1000, "Published year is too small"],
      validate: {
        validator: (year) =>
          Number.isInteger(year) && year <= new Date().getFullYear(),
        message: "Published year must be a whole number, not in the future",
      },
    },
    availability: { type: Boolean, default: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Book", bookSchema);
