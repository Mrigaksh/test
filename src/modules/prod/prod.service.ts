import Product from "../../models/prod.model";
import mongoose from "mongoose";
import { BaseService } from "../../core/base.service";

export class ProductService extends BaseService<any>{

  constructor(){
    super(Product)
  }

 getAllWithPopulate() {
  return this.model.find()
    .populate("userId", "email")
    .populate("updatedBy", "email");
};

getOneWithPopulate (id: string) {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  return this.model.findById(id)
    .populate("userId", "email")
    .populate("updatedBy", "email");
};



createproduct(data: any, user: any) {
  if (!user?._id) {
    throw new Error("User not authenticated");
  }
  return this.model.create({
    ...data,
    userId: user._id,   
  });
}



updateProduct(id: string, data: any, user: any) {
    if (!mongoose.Types.ObjectId.isValid(id)) return null;
    return this.model.findByIdAndUpdate(
      id,
      { ...data, updatedBy: user._id },
      { new: true }
    );
  }

deleteProduct = async (productId: string) => {
  if (!mongoose.Types.ObjectId.isValid(productId)) return null;
  return Product.findByIdAndDelete(productId);
};
}