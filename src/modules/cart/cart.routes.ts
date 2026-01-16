import { Router } from "express";
import * as CartController from "./cart.controller"
import { authenticate } from "../../middlewares/authenticate";

const router = Router()

router.post("/" , authenticate , CartController.createCart)
router.get("/me" , authenticate , CartController.getMyCart)
router.delete("/" , authenticate , CartController.deleteCart)
router.post("/add", authenticate, CartController.addToCart);
router.post("/remove", authenticate, CartController.removeFromCart);

export default router 