const Book = require("../models/Book");

const notFound = (res) => res.status(404).json({ message: "Book not found" });

exports.createBook = async (req, res) => {
  const book = await Book.create(req.body);
  res.status(201).json(book);
};

exports.getBooks = async (req, res) => {
  res.json(await Book.find());
};

exports.getBook = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return notFound(res);
  res.json(book);
};

exports.updateBook = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return notFound(res);
  book.set(req.body);
  await book.save();
  res.json(book);
};

exports.deleteBook = async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return notFound(res);
  res.json({ message: "Book deleted successfully" });
};
