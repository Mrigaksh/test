import { BaseService } from "../../core/base.service";
import paymentModel, { IPayment } from "../../models/payment.model";
import ordersModel from "../../models/orders.model";
import mongoose from "mongoose";
import { error } from "node:console";

export class PaymentService extends BaseService<IPayment> {
  constructor() {
    super(paymentModel);
  }

  async createPayment(orderId: string, paymentMethod: "COD" | "ONLINE") {
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      throw new Error("Invalid Order Id");
    }

    const order = await ordersModel.findById(orderId);

    if (!order) throw new Error("Order not found");

    if (order.orderStatus === "Cancelled")
      throw new Error("Cancelled Order cannot be paid");

    const existingPayment = await this.model.findOne({ orderId });

    if (existingPayment) return existingPayment;

    const payment = await this.create({
      orderId,
      paymentMethod,
      paymentStatus: paymentMethod === "COD" ? true : false,
    });

    if (paymentMethod === "COD") {
      order.orderStatus = "Delivered";
      await order.save();
    }
    return payment;
  }

  async confirmPayment(paymentId: string) {
    if (!mongoose.Types.ObjectId.isValid(paymentId)) {
      throw new Error("Invalid Payment Id");
    }

    const payment = await this.model.findById(paymentId);

    if (!payment) throw new Error("Payment not found");

    if (payment.paymentStatus === true) return payment;

    payment.paymentStatus = true;
    await payment.save();

    const order = await ordersModel.findById(payment.orderId);

    if (!order) throw new Error("Order Not found");

    if (order.orderStatus === "Cancelled") {
      throw new Error("Order already cancelled");
    }

    order.orderStatus = "Delivered";
    await order.save();

    return payment;
  }
  async getPaymentById(paymentId: string) {
    return this.model.findById(paymentId).populate("orderId");
  }
}
