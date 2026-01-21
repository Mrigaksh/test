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
  totalamount: {
    type: Number,
    ref: "cartitems",
  },
  items: [
    {
      type: Schema.Types.ObjectId,
      ref: "cartitems",
      required : true
    },
  ],
});

export default model<IOrder>("orders", OrderSchema);