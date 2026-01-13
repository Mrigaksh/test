import mongoose, { Document, Schema } from "mongoose";

export interface IPayment extends Document {
  orderId: mongoose.Schema.Types.ObjectId;
  paymentStatus: boolean;
  paymentMethod: "COD" | "ONLINE";
}

const PaymentSchema = new Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "orders",
    required: true,
  },
  paymentStatus: {
    type: Boolean,
    default: false,
  },
  paymentMethod: {
    type: String,
    enum: ["COD", "ONLINE"],
    required: true,
  },
});

export default mongoose.model<IPayment>("payments", PaymentSchema);
