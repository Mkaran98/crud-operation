import React, { useEffect, useState } from "react";
import { bookbaseURL } from "../../axios.js";

function Home() {
  const [bookForm, setBookForm] = useState({
    bookName: "",
    bookTitle: "",
    Auther: "",
    bookPrice: "",
    publishDate: "",
  });

  const [bookList, setBookList] = useState([]);

  // GET BOOK LIST
  async function getBookList() {
    try {
      const { data } = await bookbaseURL.get("/addbooklist");
      if (data?.success) {
        setBookList(data?.books);
      }
    } catch (error) {
      console.log(error);
    }
  }

  // HANDLE INPUT CHANGE
  function handleChange(e) {
    const { name, value } = e.target;
    setBookForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // SUBMIT DATA
  async function handleSubmit() {
    try {
      const { data } = await bookbaseURL.post("/addbook", bookForm);
      if (data?.success) {
        alert(data?.message);
        getBookList(); // refresh list
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getBookList();
  }, []);

  return (
    <div className="flex flex-col items-center">
      {/* INPUT FORM */}
      <div className="flex gap-5 mt-5 w-[90%] flex-wrap justify-center">
        <div className="flex flex-col flex-1 min-w-[200px]">
          <label>Book Name</label>
          <input
            type="text"
            placeholder="Book Name"
            className="border-2 rounded p-1"
            name="bookName"
            value={bookForm.bookName}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col flex-1 min-w-[200px]">
          <label>Book Title</label>
          <input
            type="text"
            placeholder="Book Title"
            className="border-2 rounded p-1"
            name="bookTitle"
            value={bookForm.bookTitle}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col flex-1 min-w-[200px]">
          <label>Author</label>
          <input
            type="text"
            placeholder="Author"
            className="border-2 rounded p-1"
            name="Auther"
            value={bookForm.Auther}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col flex-1 min-w-[200px]">
          <label>Selling Price</label>
          <input
            type="text"
            placeholder="Selling Price"
            className="border-2 rounded p-1"
            name="bookPrice"
            value={bookForm.bookPrice}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col flex-1 min-w-[200px]">
          <label>Publish Date</label>
          <input
            type="date"
            className="border-2 rounded p-1"
            name="publishDate"
            value={bookForm.publishDate}
            onChange={handleChange}
          />
        </div>

        <div>
          <button
            className="bg-blue-500 text-white px-4 py-1 rounded mt-5"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>
      </div>

      {/* BOOK TABLE */}
      <div className="w-[90%] mt-8">
        <table className="w-full border-collapse border border-gray-400">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Book Name</th>
              <th className="border p-2">Book Title</th>
              <th className="border p-2">Author</th>
              <th className="border p-2">Price</th>
              <th className="border p-2">Publish Date</th>
            </tr>
          </thead>

          <tbody>
            {bookList.length > 0 ? (
              bookList.map((book, index) => (
                <tr key={index}>
                  <td className="border p-2">{book.bookName}</td>
                  <td className="border p-2">{book.bookTitle}</td>
                  <td className="border p-2">{book.Auther}</td>
                  <td className="border p-2">{book.bookPrice}</td>
                  <td className="border p-2">{book.publishDate}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="border p-2 text-center" colSpan={5}>
                  No Books Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Home;
