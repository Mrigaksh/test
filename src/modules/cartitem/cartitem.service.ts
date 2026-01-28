import { BaseService } from "../../core/base.service";
import CartItemModel, { ICartItem } from "../../models/cartitem.model";
import ProductModel from "../../models/prod.model";
import mongoose from "mongoose";

export class CartItemService extends BaseService<ICartItem> {
  constructor() {
    super(CartItemModel);
  }

  async addCartItem(userId: string, productId: string, quantity: number) {
    const product = await ProductModel.findById(productId);
    if (!product) throw new Error("Product not found");
    if (quantity > product.stockqty)
      throw new Error(`Only ${product.stockqty} items available`);

    const existingItem = await this.model.findOne({ userId, productId });

    if (existingItem) {
      const newQty = existingItem.quantity + quantity;
      if (newQty > product.stockqty)
        throw new Error(`Only ${product.stockqty} items available`);

      existingItem.quantity = newQty;
      existingItem.total = newQty * product.prod_price;
      return existingItem.save();
    }

    return this.model.create({
      userId: new mongoose.Types.ObjectId(userId),
      productId: new mongoose.Types.ObjectId(productId),
      quantity,
      price: product.prod_price,
      total: product.prod_price * quantity,
    });
  }

  findByUser(userId: string) {
    return this.model
      .find({ userId })
      .populate("productId");
  }

async updateQuantity(id: string, quantity: number) {
  const item = await this.model.findById(id).populate("productId");
  if (!item) throw new Error("Cart item not found");

  const product = item.productId as any;
  console.log(quantity)
  console.log(item)
  if (quantity > product.stockqty)
    throw new Error(`Only ${product.stockqty} items available`);

  item.quantity = quantity;
  item.total = item.price * quantity;
  return item.save();
}

}
