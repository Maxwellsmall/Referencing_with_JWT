import express, { Router } from "express";
import {
  deleteAllUser,
  deleteUser,
  getAll,
  getOne,
  loginUser,
  register,
  updateUser,
} from "../controller/UserController";

export const userRouter: Router = express.Router();

userRouter.get("/getAll", getAll);
userRouter.get("/getOne/:id", getOne);
userRouter.post("/register", register);
userRouter.post("/loginUser", loginUser);
userRouter.patch("/updateUser/:id", updateUser);
userRouter.delete("/deleteUser/:id", deleteUser);
userRouter.delete("/deleteAllUser", deleteAllUser);
