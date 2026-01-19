// src/modules/cart/cart.routes.ts
import { BaseRoute } from "../../core/base.routes";
import CartController from "./cart.controller";
import { authenticate } from "../../middlewares/authenticate";

class CartRoute extends BaseRoute {
  constructor() {
    const controller = new CartController();
    super(controller, authenticate);

    this.router.post("/", authenticate, controller.create);
    this.router.get("/me", authenticate, controller.getMyCart);
    this.router.delete("/", authenticate, controller.delete);
  }
}

export default new CartRoute().router;
