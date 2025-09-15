import express, { Request, Response } from "express";
import { IBook, bookModel } from "../model/BookModel";

export const getAllBooks = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const getBooks = await bookModel.find();
    if (!getBooks) {
      res.status(404).json({ message: "No books in the database" });
    }
    res
      .status(200)
      .json({ message: "Books gotten successfully", data: getBooks });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const getOne = async (req: Request, res: Response): Promise<void> => {
  try {
    const getABook = await bookModel.findById(req.params.id);
    if (!getABook) {
      res.status(404).json({ message: "Book not found" });
      return;
    }
    res
      .status(200)
      .json({ message: "Book gotten successfully", data: getABook });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const createBook = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { title, author, yearPublished, category, seller } = req.body;
    if (!title || author || !yearPublished || !category || !seller) {
      res.status(400).json({ message: "All fields are required" });
      return;
    }

    const checkIfBookExist = await bookModel.findOne({ title });

    if (checkIfBookExist) {
      res.status(400).json({ message: "Book already exist" });
      return;
    }

    const create = await bookModel.create({
      title,
      author,
      yearPublished,
      category,
      seller,
    });
    res
      .status(201)
      .json({ message: "Book created successfully", data: create });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const updateBook = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { title, author, yearPublished, category, seller } = req.body;

    const findBookToUpdate = await bookModel.findByIdAndUpdate(
      req.params.id,
      { title, author, yearPublished, category, seller },
      { new: true }
    );

    if (!findBookToUpdate) {
      res
        .status(404)
        .json({ message: "Book not found", data: findBookToUpdate });
    }
    res.status(200).json({ message: "Book updated successfully" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const deleteBook = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const findBookToDelete = await bookModel.findByIdAndDelete(req.params.id);

    if (!findBookToDelete) {
      res.status(404).json({ message: "Book not found" });
      return;
    }
    res
      .status(200)
      .json({ message: "Book deleted successfully", data: findBookToDelete });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const deleteAll = async (req: Request, res: Response): Promise<void> => {
  try {
    await bookModel.deleteMany();
    res
      .status(200)
      .json({ message: "All books deleted successfully in the database" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};
