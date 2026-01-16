import mongoose, { Schema, model, Document , Types} from "mongoose";

export interface Iprod extends Document {
  prod_name: string;
  prod_price: number;
  stockqty: number;
  userId: Types.ObjectId;
  updatedBy ?:Types.ObjectId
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
  description: {
    type : String,
    required : true
  },

  stockqty: {
    type: Number,
    required: true,
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: "users",
    required: true,
  },
  updatedBy : {
    type : Schema.Types.ObjectId,
    ref : "users"
  }
  
});

export default model<Iprod>("prods", prodSchema);
