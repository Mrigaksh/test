import * as CartService from "./cart.service";
import { AuthRequest } from "../../middlewares/authenticate";
import { Request, Response } from "express";

export const createCart = async (req: AuthRequest, res: Response) => {
  try {
    const cart = await CartService.createcart(req.user._id);
    res.status(201).json(cart);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to create cart" });
  }
};

export const getMyCart = async (req: AuthRequest, res: Response) => {
  try {
    const cart = await CartService.getcart(req.user._id);

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }
    res.json(cart);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to fetch the cart" });
  }
};

export const deleteCart = async (req: AuthRequest, res: Response) => {
  try {
    await CartService.clearCart(req.user._id);
    res.json({ message: "Cart cleared successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to delete the cart" });
  }
};

export const addToCart = async (req: AuthRequest, res: Response) => {
  try {
    const { productId } = req.body;
    const cart = await CartService.addProductToCart(req.user._id, productId);

    res.json(cart);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to add to cart" });
  }
};

export const removeFromCart = async (req: AuthRequest, res: Response) => {
  try {
    const { productId } = req.body;
    const cart = await CartService.removeProductFromCart(
      req.user._id,
      productId
    );

    res.json(cart);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to add to cart" });
  }
};
