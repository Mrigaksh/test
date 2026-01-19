import { BaseRoute } from "../../core/base.routes";
import { roleController } from "./role.controller";
import { authenticate } from "../../middlewares/authenticate";
import { allowRoles } from "../../middlewares/allowRoles";

class RoleRoute extends BaseRoute {
  constructor() {
    super(roleController, authenticate);

    this.router.post("/", authenticate, allowRoles(2), roleController.create);
    this.router.get("/", authenticate, allowRoles(2, 1), roleController.getAll);
  }
}

export default new RoleRoute().router;
