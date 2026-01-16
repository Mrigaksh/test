import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate";
import { allowRoles } from "../../middlewares/allowRoles";
import * as prodcontroller from "./prod.controller"

const router = Router()

router.get("/" , authenticate , prodcontroller.getallproducts)
router.get("/:id" , authenticate , prodcontroller.getproduct)


router.post("/" , authenticate , allowRoles(2,1), prodcontroller.createproduct)
router.delete("/:id" , authenticate , allowRoles(2) , prodcontroller.deleteproduct)

router.patch("/:id" , authenticate , allowRoles(2,1) , prodcontroller.updateproduct)


export default router