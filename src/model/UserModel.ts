import mongoose, { model, Schema } from "mongoose";

export interface IUser extends Document {
  fullName: string;
  email: string;
  password: string;
  phoneNumber: string;
  isLogin: boolean;
  books: mongoose.Types.ObjectId[];
}

const userSchema = new mongoose.Schema<IUser>(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    isLogin: { type: Boolean, default: false },
    books: [{ type: mongoose.Types.ObjectId, ref: "myBooks" }],
  },
  { timestamps: true }
);

export const userModel = mongoose.model<IUser>("myUsers", userSchema);
