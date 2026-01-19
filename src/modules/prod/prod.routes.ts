// src/modules/product/prod.routes.ts
import { BaseRoute } from "../../core/base.routes";
import { productController } from "./prod.controller";
import { authenticate } from "../../middlewares/authenticate";
import { allowRoles } from "../../middlewares/allowRoles";

class ProductRoute extends BaseRoute {
  constructor() {
    super(productController, authenticate);

    this.router.post("/", authenticate, allowRoles(2,1), productController.create);
    this.router.patch("/:id", authenticate, allowRoles(2,1), productController.update);
    this.router.delete("/:id", authenticate, allowRoles(2), productController.delete);
    this.router.get("/", authenticate, productController.getAll);
    this.router.get("/:id", authenticate, productController.getOne);
  }
}

export default new ProductRoute().router;
