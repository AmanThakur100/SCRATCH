import mongoose, { Schema } from "mongoose";

const ownerSchema = new Schema(
  {
    fullname: {
      type: String,
      required: true,
      trim: true,
    },
    email: String,
    password: String,
    products: {
      type: Array,
      default: [],
    },
    picture: String,
    gstin: String,
  },
  { timestamps: true },
);

export const Owner = mongoose.model("Owner", ownerSchema);
