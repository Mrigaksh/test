import mongoose, { Schema, model, Document } from "mongoose";

export interface IOrder extends Document {
  userId: mongoose.Schema.Types.ObjectId;
  orderStatus: "Pending" | "Delivered" | "Cancelled";
  cartId: mongoose.Schema.Types.ObjectId;
  products: mongoose.Schema.Types.ObjectId[];
}

const OrderSchema = new Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true,
  },
  orderStatus: {
    type: String,
    enum: ["Pending", "Delivered", "Cancelled"],
    default: "Pending",
  },
  cartId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "carts",
  },
  products: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "prods",
    },
  ],
});

export default model<IOrder>("orders", OrderSchema);