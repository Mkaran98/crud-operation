import express from "express";
import {
  bookStoreController,
  booklistController,
} from "../controllers/book.controller.js";
const router = express.Router();

router.post("/addbook", bookStoreController);
router.get("/addbooklist", booklistController);
export default router;
