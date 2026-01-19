import mongoose , {Schema , model , Document, Types} from "mongoose";

export interface ICartItem extends Document {
  cartId: Types.ObjectId;
  productId : Types.ObjectId; 
  quantity: number;
  price : number;
  total : number;
}

const CartItemSchema = new Schema({
  cartId: {
    type: Schema.Types.ObjectId,
    ref: "carts",
    required: true,
  },
  productId : {
    type : Schema.Types.ObjectId,
    ref : "prods",
    required : true
  },
  quantity: {
    type: Number,
    required: true,
    min : 1
  },
    price: {
    type: Number,
    required: true,
    },
    total : {
      type:Number , 
      required : true
    }
} , {timestamps: true});

export default model<ICartItem>("cartitems", CartItemSchema);