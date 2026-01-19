// src/modules/cart/cart.controller.ts
import { Response } from "express";
import { BaseController } from "../../core/base.controller";
import { cartService , CartService} from "./cart.service";
import { createdresponse, okresponse, notfoundresponse, servererrorresponse } from "../../utils/Response";

class CartController extends BaseController<CartService> {
  constructor() {
    super(cartService);
  }

  create = async (req: any, res: Response) => {
    try {
      const cart = await this.service.createCartForUser(req.user._id);
      return createdresponse(res, cart, "Cart created successfully");
    } catch (error) {
      console.error(error);
      return servererrorresponse(res);
    }
  };

  getMyCart = async (req: any, res: Response) => {
    try {
      const cart = await this.service.getMyCart(req.user._id);
      if (!cart) return notfoundresponse(res, null, "Cart not found");
      return okresponse(res, cart, "Cart fetched successfully");
    } catch (error) {
      console.error(error);
      return servererrorresponse(res);
    }
  };

  delete = async (req: any, res: Response) => {
    try {
      const cart = await this.service.clearMyCart(req.user._id);
      if (!cart) return notfoundresponse(res, null, "Cart not found");
      return okresponse(res, cart, "Cart cleared successfully");
    } catch (error) {
      console.error(error);
      return servererrorresponse(res);
    }
  };
}

export default CartController;
