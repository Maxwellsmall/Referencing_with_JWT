import express, { Router } from "express";
import {
  deleteAll,
  deleteBook,
  getAllBooks,
  updateBook,
  getOne,
  createBook,
} from "../controller/BookController";

export const bookRouter: Router = express.Router();

bookRouter.get("/getAllBooks", getAllBooks);
bookRouter.get("/getOne", getOne);
bookRouter.post("/createBook", createBook);
bookRouter.patch("/updateBook/:id", updateBook)
bookRouter.delete("/deleteBook/:id", deleteBook)
bookRouter.delete("/deleteAll", deleteAll)
