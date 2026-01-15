import {Router} from "express"
import { authenticate } from "../../middlewares/authenticate"
import { allowRoles } from "../../middlewares/allowRoles"
import * as roleController from "./role.controller";

const router = Router()

router.post("/"  , authenticate , allowRoles(2) , roleController.createRole)
router.get("/"  , authenticate , allowRoles(2,1) , roleController.getRoles)


export default router