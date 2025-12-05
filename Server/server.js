import express from "express";
import connectToDB from "./database/db.js";
import bookRouter from "../Server/routes/book.router.js";
import cors from "cors"
const app = express();


connectToDB();
app.use(express.json());
app.use(cors())

const port = 3000;

app.get("/", (req, res) => {
  res.send({ message: "hello word" });
});

app.use("/book", bookRouter);

app.listen(port, () => {
  console.log(`server is running on ${port}`);
});
