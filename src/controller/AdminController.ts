import express, { Request, Response } from "express";
import { IAdmin, adminModel } from "../model/AdminModel";
import argon2 from "argon2";

export const getAllBooks = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const getBooks = await adminModel.find();
    if (!getBooks) {
      res.status(404).json({ message: "No admin in the database" });
    }
    res
      .status(200)
      .json({ message: "Admin gotten successfully", data: getBooks });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const getOne = async (req: Request, res: Response): Promise<void> => {
  try {
    const getABook = await adminModel.findById(req.params.id);
    if (!getABook) {
      res.status(404).json({ message: "Admin not found" });
      return;
    }
    res
      .status(200)
      .json({ message: "Admin gotten successfully", data: getABook });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const createAdmin = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { fullName, email, password, phoneNo, confirmPassword } = req.body;
    if (!fullName || !email || !password || !phoneNo) {
      res.status(400).json({ message: "All fields are required" });
      return;
    }

    const checkIfAdminExist = await adminModel.findOne({ email });

    if (checkIfAdminExist) {
      res.status(400).json({ message: "Admin already exist " });
      return;
    }

    if (password !== confirmPassword) {
      res.status(400).json({ message: "Password does not match" });
    }

    const hashPassword = await argon2.hash(password);
    const createAdmin = adminModel.create({
      fullName,
      email,
      password: hashPassword,
      phoneNo,
    });
    res
      .status(201)
      .json({ message: "Admin created successfully", data: createAdmin });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

const loginAdmin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "All fields are required" });
      return;
    }

    const checkIfAdminExist = await adminModel.findOne({ email });
    if (!checkIfAdminExist) {
      res
        .status(404)
        .json({ message: "Admin not found", data: checkIfAdminExist });
      return;
    }

    const isMatch = await argon2.verify(checkIfAdminExist.password, password);

    if (!isMatch) {
      res.status(404).json({ message: "Invalid email or password" });
    }
    res.status(200).json({
      message: "Login successful",
      email: checkIfAdminExist.email,
      password: checkIfAdminExist.password,
    });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const updateAdmin = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { fullName, email, password, phoneNo } = req.body;

    const findAdminToUpdate = await adminModel.findByIdAndUpdate(
      req.params.id,
      { fullName, email, password, phoneNo },
      { new: true }
    );

    if (!findAdminToUpdate) {
      res.status(404).json({ message: "Admin not found" });
    }
    res.status(200).json({ message: "Admin updated successfully" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const deleteAdmin = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const findBookToDelete = await adminModel.findByIdAndDelete(req.params.id);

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
    await adminModel.deleteMany();
    res
      .status(200)
      .json({ message: "All books deleted successfully in the database" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const forgottenPassword = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { newPassword, confirmedPassword, email } = req.body;
    if (!newPassword || !confirmedPassword) {
      res.status(400).json({ message: "All fields are required" });
    }

    const checkIfUserExist = await adminModel.findOne({ email });
    if (!checkIfUserExist) {
      res.status(404).json({ message: "Admin not found" });
      return;
    }

    if (newPassword !== confirmedPassword) {
      res.status(400).json({ message: "Password does not match" });
      return;
    }
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};
