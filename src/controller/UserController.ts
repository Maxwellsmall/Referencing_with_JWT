import express, { Response, Request } from "express";
import argon2 from "argon2";
import { userModel, IUser } from "../model/UserModel";

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const getUsers = await userModel.find();
    if (!getUsers) {
      res.status(400).json({ message: "No user exist in the database" });
      return;
    }
    res.status(200).json({ message: "Users gotten successfully", getUsers });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const getOne = async (req: Request, res: Response): Promise<void> => {
  try {
    const getUser = await userModel.findById(req.params.id);
    if (!getUser) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    res.status(200).json({ message: "User gotten successfully", getUser });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred" });
  }
};

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { fullName, email, password, phoneNumber, confirmPassword } =
      req.body;
    if (!fullName || !email || !password || !phoneNumber) {
      res.status(400).json({ message: "All fields are required" });
    }

    const checkIfUserExist = await userModel.findOne({ email });
    if (checkIfUserExist) {
      res.status(400).json({ message: "User already exist" });
      return;
    }
    const hashPassword = await argon2.hash(password);
    const createUser = await userModel.create({
      fullName,
      email,
      password: hashPassword,
      phoneNumber,
      confirmPassword,
    });
    // const user = await new userModel({})
    // await createUser.save()

    if (password !== confirmPassword) {
      res.status(400).json({ message: "Password does not match" });
      return;
    }
    if (password.length < 3) {
      res
        .status(400)
        .json({ message: "password must be at least three characters" });
      return;
    }
    if (password.length > 50) {
      res.status(400).json({
        message: "password must be within the range of 3-50 characters",
      });
      return;
    }
    if (password.length >= 3 && password.length <= 50) {
      res.status(200).json({ message: "Good password" });
      return;
    }
    res
      .status(201)
      .json({ message: "User created successfully", data: createUser });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred" });
  }
};

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "All fields are required" });
      return;
    }
    const checkIfUserExist = await userModel.findOne({ email });

    if (!checkIfUserExist) {
      res.status(400).json({ message: "User not found" });
      return;
    }

    const isMatch = await argon2.verify(checkIfUserExist.password, password);
    if (!isMatch) {
      res.status(400).json({ message: "Invalid email or password" });
      return;
    }

    res.status(200).json({
      message: "Login successfully",
      password: checkIfUserExist.password,
      email: checkIfUserExist.email,
    });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred" });
  }
};

export const updateUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { fullName, email, password, phoneNo } = req.body;

    const findUserToUpdate = await userModel.findByIdAndUpdate(
      req.params.id,
      { fullName, email, password, phoneNo },
      { new: true }
    );

    if (!findUserToUpdate) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res
      .status(200)
      .json({ message: "User updated successfully", findUserToUpdate });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred" });
  }
};

export const deleteUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const deleteAUser = await userModel.findByIdAndDelete(req.params.id);
    if (!deleteAUser) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred" });
  }
};

export const deleteAllUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    await userModel.deleteMany();
    res.status(200).json({ message: "All user deleted in the database" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred" });
  }
};
