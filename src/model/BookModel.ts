import mongoose from "mongoose";

export interface IBook extends Document {
  title: string;
  author: string;
  yearPublished: string;
  category: string;
  seller: mongoose.Schema.Types.ObjectId;
}

const bookSchema = new mongoose.Schema<IBook>({
  title: { type: String, required: true },
  author: { type: String, required: true },
  yearPublished: { type: String, required: true },
  category: { type: String, required: true },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "myUsers",
    required: true,
  },
});

export const bookModel = mongoose.model<IBook>("myBooks", bookSchema);
