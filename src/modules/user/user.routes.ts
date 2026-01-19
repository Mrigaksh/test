import { BaseRoute } from "../../core/base.routes";
import { userController } from "./user.controller";
import { authenticate } from "../../middlewares/authenticate";
import { allowRoles } from "../../middlewares/allowRoles";

class UserRoute extends BaseRoute {
  constructor() {
    super(userController, authenticate);  

    this.router.post("/register", userController.register);
    this.router.post("/login", userController.login);

    this.router.get("/me", authenticate, userController.getMyProfile);
    this.router.patch("/change-password", authenticate, userController.changeMyPassword);

    this.router.post("/create-subadmin", authenticate, allowRoles(2), userController.createSubadmin);
  }
}

export default new UserRoute().router;
