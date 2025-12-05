import book from "../models/book.model.js";

// ADD BOOK
async function bookStoreController(req, res) {
  try {
    const { bookName, bookTitle, Auther, bookPrice, publishDate } = req.body;

    if (!bookName || !bookTitle || !Auther || !bookPrice || !publishDate) {
      return res.json({ success: false, message: "All fields are required" });
    }

    const bookAdd = await book.create(req.body);

    return res.json({
      success: true,
      message: "Book added successfully",
      book: bookAdd,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

// GET BOOK LIST
async function booklistController(req, res) {
  try {
    const booklist = await book.find({}).sort({ createdAt: -1 });

    return res.json({
      success: true,
      books: booklist,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

export { bookStoreController, booklistController };
