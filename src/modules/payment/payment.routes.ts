import { BaseRoute } from "../../core/base.routes";
import paymentController from "./payment.controller"
import { authenticate } from "../../middlewares/authenticate";


class PaymentRoute extends BaseRoute{
    constructor(){
        super(paymentController , authenticate)
    
        this.router.post("/:id" , authenticate , paymentController.createPayment)
        this.router.patch("/confirm/:paymentId" , authenticate , paymentController.confirmPayment)
    }
}

export default new PaymentRoute().router
