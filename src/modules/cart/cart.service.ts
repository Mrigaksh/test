// src/modules/cart/cart.service.ts
import Cart from "../../models/cart.model";
import { BaseService } from "../../core/base.service";
import { Types } from "mongoose";

export class CartService extends BaseService<any> {
  constructor() {
    super(Cart);
  }

  createCartForUser(userId: Types.ObjectId) {
    return this.model.findOneAndUpdate(
      { userId, isdeleted: false },
      {
        userId,
        totalPrice: 0,
        products: [],
        isdeleted: false,
      },
      { new: true, upsert: true }
    );
  }

  getMyCart(userId: Types.ObjectId) {
    return this.model.findOne({ userId, isdeleted: false }).populate("products");
  }

  clearMyCart(userId: Types.ObjectId) {
    return this.model.findOneAndUpdate(
      { userId, isdeleted: false },
      { isdeleted: true, products: [], totalPrice: 0 },
      { new: true }
    );
  }
}

export const cartService = new CartService();
