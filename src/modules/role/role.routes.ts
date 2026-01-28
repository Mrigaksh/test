// src/modules/role/role.routes.ts
import { Router } from "express";
import { roleController } from "./role.controller";
import { authenticate } from "../../middlewares/authenticate";
import { allowRoles } from "../../middlewares/allowRoles";

const router = Router();

router.patch("/assign-role", authenticate, allowRoles(2), roleController.assignRole);

router.post("/", authenticate, allowRoles(2), roleController.create);
router.get("/", authenticate, allowRoles(2, 1), roleController.getAll);

export default router;
