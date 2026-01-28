// src/modules/user/user.routes.ts
import { Router } from "express";
import { userController } from "./user.controller";
import { authenticate } from "../../middlewares/authenticate";
import { allowRoles } from "../../middlewares/allowRoles";

const router = Router();

router.post("/register", userController.register);
router.post("/login", userController.login);

router.patch("/change-password", authenticate, userController.changeMyPassword);

router.post(  "/create-subadmin", authenticate, allowRoles(2), userController.createSubadmin);

router.get("/all", authenticate, allowRoles(2, 1), userController.getUsers);
router.get("/:id", authenticate, allowRoles(2, 1), userController.getUserById);

export default router;
