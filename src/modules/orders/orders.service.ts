import { BaseService } from "../../core/base.service";

import ordersModel, { IOrder } from "../../models/orders.model";

import cartitemModel from "../../models/cartitem.model";
import { error } from "node:console";
import { populate } from "dotenv";

export class OrderService extends BaseService<IOrder> {
  constructor() {
    super(ordersModel);
  }

  async checkout(userId: string) {
    const cartItems = await cartitemModel.find({userId});
    if (!cartItems || cartItems.length === 0) {
    }

    const totalamount = cartItems.reduce((sum, item) => sum + item.total, 0);
    const order = this.create({
      userId,
      items: cartItems.map((i) => i._id),
      totalamount,
      orderstatus: "Pending",
    });
  }

  async findMyOrders(userId: string) {
    return this.model
      .find({ userId })
      .populate({ path: "items", populate: { path: "productId" } })
      .sort({ createdAt: -1 });
  }

  async cancelOrder(userId: string , orderId : string) {
    const order = await this.model.findOne({ _id: orderId, userId });

    if (!order) return null;

    if (order.orderStatus !== "Pending") {
      throw new Error("Only pending orders can be cancelled");
    }

    order.orderStatus = "Cancelled";
    return order.save();
  }

  async findOneForUser(userId : string , orderId : string){
    return this.model.findOne({_id : orderId , userId}).populate({
        path : "items" , 
        populate : {path : "productId"}
    })
  }
}
