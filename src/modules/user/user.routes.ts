import * as userController from "./user.controller";
import { Router } from "express";
import {allowRoles}  from "../../middlewares/allowRoles"
import { authenticate } from "../../middlewares/authenticate";
const router = Router()

router.post("/auth/register", userController.register);
router.post("/auth/login", userController.login);


router.get("/me" ,authenticate, userController.getMyProfile);
router.patch("/:id/password" ,authenticate , userController.changeMyPassword);

// Admin/sub-admin routes
router.get("/", authenticate, allowRoles(1, 2), userController.getUsers);
router.get("/:id", authenticate, userController.getUserById);

router.post("/subadmin", authenticate, allowRoles(2), userController.createSubadmin);
router.patch("/:id/role", authenticate, allowRoles(2), userController.updateUserRole);


export default router;