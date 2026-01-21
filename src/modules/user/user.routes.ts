import { BaseRoute } from "../../core/base.routes";
import { userController } from "./user.controller";
import { authenticate } from "../../middlewares/authenticate";
import { allowRoles } from "../../middlewares/allowRoles";

class UserRoute extends BaseRoute {
  constructor() {
    super(userController);  

    this.router.post("/register", userController.register);
    this.router.post("/login", userController.login);
    this.router.patch("/change-password", authenticate, userController.changeMyPassword);

    this.router.post("/create-subadmin", authenticate, allowRoles(2), userController.createSubadmin);
    this.router.get("/all" , authenticate , allowRoles(2,1) , userController.getUsers)
    this.router.get("/:id" ,authenticate , allowRoles(2,1) ,userController.getUserById)
  }
}

export default new UserRoute().router;
