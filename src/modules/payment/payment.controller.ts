import {Request , Response } from "express";
import {PaymentService} from "./payment.services"

import { okresponse , servererrorresponse , notfoundresponse , createdresponse , badrequestresponse } from "../../utils/Response";

import { AuthRequest } from "../../middlewares/authenticate";
import { BaseController } from "../../core/base.controller";


class PaymentController extends BaseController<PaymentService>{
    constructor(){
        super(PaymentService)
    }

    createPayment = async(req :Request , res : Response ) => {
        try{    
            const orderId = req.params.id
            const {paymentMethod} = req.body

            if(!orderId) return badrequestresponse(res , null , "Order Id not found")
            
            if(!paymentMethod) return badrequestresponse(res , null , "Please select payment Method")
        
            const payment = await this.service.createPayment(orderId as string , paymentMethod)
            
            return okresponse(res , payment , "Payment Successful")
        }catch(err){
            console.log(err)
            return servererrorresponse(res)
        }
    }



    confirmPayment = async(req : Request , res : Response) => {
        try{
            const {paymentId} = req.params

            if(!paymentId) return badrequestresponse(res , null , "Provide payment Id")

            const payment = await this.service.confirmPayment(paymentId as string)
            return okresponse(res , payment , "Payment confirmed")
        }catch(err){
            console.log(err)
            return servererrorresponse(res)
        }
    }
}

const paymentController = new PaymentController();
export default paymentController;