import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate";
import { orderController } from "./orders.controller";

const router = Router();

router.post("/checkout", authenticate, orderController.checkout);
router.get("/my", authenticate, orderController.getMyOrders);

router.get("/:id", authenticate, orderController.getOne);
router.patch("/cancel/:id", authenticate, orderController.cancelOrder);

export default router;
