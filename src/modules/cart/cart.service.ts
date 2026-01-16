import Cart from "../../models/cart.model";
import Product from "../../models/prod.model";
import { Types } from "mongoose";

/**
 * CREATE CART
 */
export const createcart = async (userId: Types.ObjectId) => {
  const existingCart = await Cart.findOne({
    userId,
    isdeleted: false,
  });

  if (existingCart) return existingCart;

  const cart = await Cart.create({
    userId,
    totalPrice: 0,
    products: [],
    isdeleted: false,
  });

  return cart;
};

/**
 * GET USER CART
 */
export const getcart = async (userId: Types.ObjectId) => {
  return Cart.findOne({
    userId,
    isdeleted: false,
  }).populate("products");
};

/**
 * CLEAR CART
 */
export const clearCart = async (userId: Types.ObjectId) => {
  return Cart.findOneAndUpdate(
    { userId, isdeleted: false },
    {
      isdeleted: true,
      products: [],
      totalPrice: 0,
    },
    { new: true }
  );
};

/**
 * ADD PRODUCT TO CART
 */
export const addProductToCart = async (
  userId: Types.ObjectId,
  productId: string
) => {
  const cart = await Cart.findOne({ userId, isdeleted: false });
  if (!cart) throw new Error("Cart not found");

  const product = await Product.findById(productId);
  if (!product) throw new Error("Product not found");

  cart.products.push(product._id);
  cart.totalPrice += product.prod_price;

  await cart.save();
  return cart;
};

/**
 * REMOVE PRODUCT FROM CART
 */
export const removeProductFromCart = async (
  userId: Types.ObjectId,
  productId: string
) => {
  const cart = await Cart.findOne({ userId, isdeleted: false });
  if (!cart) throw new Error("Cart not found");

  const product = await Product.findById(productId);
  if (!product) throw new Error("Product not found");

  const index = cart.products.findIndex(
    (p) => p.toString() === productId
  );

  if (index === -1) {
    throw new Error("Product not in cart");
  }

  cart.products.splice(index, 1);
  cart.totalPrice -= product.prod_price;

  await cart.save();
  return cart;
};
