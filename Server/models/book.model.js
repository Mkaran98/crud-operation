import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    bookName: {
      type: String,
      required: true,
    },
    bookTitle: {
      type: String,
      required: true,
    },
    Auther: {
      type: String,
      required: true,
    },
    bookPrice: {
      type: String,
      required: true,
    },
    publishDate: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const book = new mongoose.model("book", bookSchema);

export default book;
