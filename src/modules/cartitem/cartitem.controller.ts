import { BaseController } from "../../core/base.controller";
import { CartItemService } from "./cartitem.service";
import { Request, Response } from "express";
import {
  okresponse,
  badrequestresponse,
  servererrorresponse,
  notfoundresponse,
  createdresponse,
} from "../../utils/Response";

class CartItemController extends BaseController<CartItemService> {
  constructor() {
    super(CartItemService);
  }

  addCartItem = async (req: any, res: Response) => {
    try {
      const { productId, quantity } = req.body;
      const userId = req.user._id;

      if (!productId || !quantity) {
        return badrequestresponse(res, null, "All fields required");
      }

      const item = await this.service.addCartItem(userId, productId, Number(quantity));
      return createdresponse(res, item, "Item added to cart");
    } catch (err: any) {
      console.error(err);
      return badrequestresponse(res, null, err.message);
    }
  };

  getCartItems = async (req: any, res: Response) => {
    try {
      const userId = req.user._id;
      const items = await this.service.findByUser(userId);
      return okresponse(res, items, "Cart items fetched");
    } catch (err) {
      console.error(err);
      return servererrorresponse(res);
    }
  };

 updateCartItemQuantity = async (req: any, res: Response) => {
    try {
      const { id } = req.params;
      const { quantity } = req.body;

      if (!id || !quantity)
        return badrequestresponse(res, null, "Item ID and quantity required");

      const updatedItem = await this.service.updateQuantity(id, Number(quantity));
      return okresponse(res, updatedItem, "Quantity updated");
    } catch (err: any) {
      console.error(err);
      return badrequestresponse(res, null, err.message);
    }
  };
}

export default new CartItemController();
