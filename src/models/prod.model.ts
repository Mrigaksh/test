import mongoose, { Schema, model, Document } from "mongoose";

export interface Iprod extends Document {
  prod_name: string;
  prod_price: number;
  stockqty: number;
  userId: mongoose.Schema.Types.ObjectId;
}

const prodSchema = new Schema({
  prod_name: {
    type: String,
    required: true,
    unique: true,
  },
  prod_price: {
    type: Number,
    required: true,
  },
  stockqty: {
    type: Number,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true,
  },
});

export default model<Iprod>("prods", prodSchema);
