import Product from "../../models/prod.model";
import mongoose from "mongoose";

export const getAllproducts = async () => {
  return Product.find()
    .populate("userId", "email")
    .populate("updatedBy", "email");
};

export const getProduct = async (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  return Product.findById(id)
    .populate("userId", "email")
    .populate("updatedBy", "email");
};

export const createproduct = async (data: any) => {
  return Product.create({
    ...data,
    userId: data.userId._id,
  });
};

export const updateproduct = async (
  updateData: any,
  productId: string,
  user: any
) => {
  if (!mongoose.Types.ObjectId.isValid(productId)) return null;

  return Product.findByIdAndUpdate(
    productId,
    {
      ...updateData,
      updatedBy: user._id,
    },
    { new: true }
  );
};

export const deleteProduct = async (productId: string) => {
  if (!mongoose.Types.ObjectId.isValid(productId)) return null;
  return Product.findByIdAndDelete(productId);
};
