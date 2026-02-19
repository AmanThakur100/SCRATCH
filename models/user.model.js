import mongoose, { Schema } from "mongoose";
import { Product } from "./product.model.js";

const UserSchema = new Schema(
  {
    fullname: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      // unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    cart: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "Product",
      },
    ],
    orders: {
      type: Array,
      default: [],
    },
    contact: Number,
    picture: String,
  },
  { timestamps: true },
);

export const User = mongoose.model("User", UserSchema);
