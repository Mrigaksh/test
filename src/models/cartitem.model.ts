import mongoose , {Schema , model , Document} from "mongoose";

export interface ICartItem extends Document {
  cartId: mongoose.Schema.Types.ObjectId;
//   productId: mongoose.Schema.Types.ObjectId;
  prodquantity: number;
  prodpricesnapshot : number;
}

const CartItemSchema = new Schema({
  cartId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "carts",
    required: true,
  },
//   productId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "prods",
//     required: true,
//   },
  prodquantity: {
    type: Number,
    required: true,
  },
    prodpricesnapshot: {
    type: Number,
    required: true,
    }
});

export default model<ICartItem>("cartitems", CartItemSchema);