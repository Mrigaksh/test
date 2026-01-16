import * as CartService from "./cart.service";
import { AuthRequest } from "../../middlewares/authenticate";
import {
  okresponse,
  createdresponse,
  badrequestresponse,
  notfoundresponse,
  servererrorresponse,
} from "../../utils/Response";
import { Response } from "express";

export const createCart = async (req: AuthRequest, res: Response) => {
  try {
    const cart = await CartService.createcart(req.user._id);
    return createdresponse(res, cart, "Cart created successfully");
  } catch (error) {
    console.error(error);
    return servererrorresponse(res);
  }
};

export const getMyCart = async (req: AuthRequest, res: Response) => {
  try {
    const cart = await CartService.getcart(req.user._id);

    if (!cart) {
      return notfoundresponse(res, null, "Cart not found");
    }

    return okresponse(res, cart, "Cart fetched successfully");
  } catch (error) {
    console.error(error);
    return servererrorresponse(res);
  }
};

export const deleteCart = async (req: AuthRequest, res: Response) => {
  try {
    const cart = await CartService.clearCart(req.user._id);

    if (!cart) {
      return notfoundresponse(res, null, "Cart not found");
    }

    return okresponse(res, cart, "Cart cleared successfully");
  } catch (error) {
    console.error(error);
    return servererrorresponse(res);
  }
};

export const addToCart = async (req: AuthRequest, res: Response) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return badrequestresponse(res, null, "productId is required");
    }

    const cart = await CartService.addProductToCart(req.user._id, productId);

    return okresponse(res, cart, "Product added to cart");
  } catch (error) {
    console.error(error);
    return servererrorresponse(res);
  }
};

export const removeFromCart = async (req: AuthRequest, res: Response) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return badrequestresponse(res, null, "productId is required");
    }

    const cart = await CartService.removeProductFromCart(
      req.user._id,
      productId
    );

    return okresponse(res, cart, "Product removed from cart");
  } catch (error) {
    console.error(error);
    return servererrorresponse(res);
  }
};
