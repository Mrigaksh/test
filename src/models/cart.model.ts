import { Schema, model, Document, Types } from "mongoose";

export interface ICart extends Document {
  userId: Types.ObjectId;
  totalPrice: number;
  isdeleted: boolean;
  products: Types.ObjectId[];
}

const CartSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    totalPrice: {
      type: Number,
      required: true,
    },
    isdeleted: {
      type: Boolean,
      default: false,
    },
    products: [
      {
        type: Schema.Types.ObjectId,
        ref: "prods",
      },
    ],
  },
  { timestamps: true }
);

export default model<ICart>("carts", CartSchema);
