import mongoose from "mongoose";

export interface IAdmin extends Document {
  fullName:string,
  email:string,
  password:string,
  phoneNo:number
}

const adminSchema = new mongoose.Schema<IAdmin>({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  phoneNo: { type: Number, required: true },

});

export const adminModel = mongoose.model<IAdmin>("myAdmin", adminSchema);
