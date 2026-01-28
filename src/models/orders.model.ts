import mongoose, { Schema, model, Document , Types } from "mongoose";

export interface IOrder extends Document {
  userId: Types.ObjectId;
  orderStatus: "Pending" | "Delivered" | "Cancelled";
  cartId: Types.ObjectId;
  products: Types.ObjectId[];
}

const OrderSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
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