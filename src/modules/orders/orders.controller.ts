import { Request, Response } from "express";
import { OrderService } from "./orders.service";

import {
  notfoundresponse,
  servererrorresponse,
  createdresponse,
  okresponse,
  badrequestresponse,
} from "../../utils/Response";
import { BaseController } from "../../core/base.controller";
import { AuthRequest } from "../../middlewares/authenticate";

class OrderController extends BaseController<OrderService> {
  constructor() {
    super(OrderService);
  }

  checkout = async (req: AuthRequest, res: Response) => {
    try {
       if (!req.user) {
        return badrequestresponse(res, null, "User not authenticated");
      }

        const userId = req.user._id;
      const order = await this.service.checkout(userId);
      return okresponse(res, order, "Order Created Successfully");
    } catch (err) {
      console.log(err);
      servererrorresponse(res);
    }
  };

  getMyOrders = async (req: AuthRequest, res: Response) => {
    try {
       if (!req.user) {
        return badrequestresponse(res, null, "User not authenticated");
      }
        const userId = req.user._id;

      const orders = await this.service.findMyOrders(userId);
      return okresponse(res, orders, "Orders Fetched");
    } catch (err) {
      console.log(err);
      servererrorresponse(res);
    }
  };

  cancelOrder = async (req: AuthRequest, res: Response) => {
    try {
         if (!req.user) {
        return badrequestresponse(res, null, "User not authenticated");
      }
      const userId = req.user._id;
      const orderId = req.params.id;

      const order = await this.service.cancelOrder(userId, orderId as string);

      if (!order) return badrequestresponse(res, null, "Order Not found");

      return okresponse(res, order, "Order Cancelled Successfully");
    } catch (err) {
      console.log(err);
      servererrorresponse(res);
    }
  };

  getOne = async (req: AuthRequest, res: Response) => {
    try {
         if (!req.user) {
        return badrequestresponse(res, null, "User not authenticated");
      }

      
      const userId = req.user._id;
      const orderId = req.params.id;

      const order = await this.service.findOneForUser(userId , orderId as string)


        if(!order) return badrequestresponse(res , null , "Order not found")

        return okresponse(res , order , "Order Fetched Successfully")
    } catch (err) {
      console.log(err);
      servererrorresponse(res);
    }
  };
}

export const orderController = new OrderController();
