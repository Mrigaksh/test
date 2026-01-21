import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate";
import CartItemController from "./cartitem.controller";

const router = Router();

router.post("/", authenticate, CartItemController.addCartItem);
router.get("/", authenticate, CartItemController.getCartItems); 
router.patch("/:id", authenticate, CartItemController.updateCartItemQuantity);
router.delete("/:id", authenticate, CartItemController.delete);

export default router;
