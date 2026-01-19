// import * as CartItemService from "./cartitem.service";
// import { AuthRequest } from "../../middlewares/authenticate";
// import {
//   okresponse,
//   createdresponse,
//   badrequestresponse,
//   notfoundresponse,
//   servererrorresponse,
// } from "../../utils/Response";
// import { Response } from "express";

// export const addCartItem = async (req: Request, res: Response) => {
//   try {
//     const { productId, quantity } = req.body;
//     if (!productId || !quantity) {
//       return badrequestresponse(res , null , "Product Id and Quantity are Required");
//     }

//     const items = await CartItemService.addCartItem( req.user_.id, productId , quantity);
//     return createdresponse(res, items, "Product added to cart");
//   }catch (error) {
//     console.log(error);
//     return notfoundresponse(res);
//   }
// };

// export const getCartItems = async (req: Request, res: Response) => {
//   try {
//     const items = await CartItemService.getCartItems(req.user._id);
//     return okresponse(res, items, "Cart Items Fetched");
//   } catch (error) {
//     console.log(error);
//     return servererrorresponse(res);
//   }
// };

// export const updateCartItem = async (req: Request, res: Response) => {
//   try {
//     const {productId} = req.params
//     const {quantity} = req.body

//     if(!quantity)  return badrequestresponse(res , null , "Quantity is required")
    
//     const items = await CartItemService.updateCartItem(req.user_.id , productId, quantity)
//     if(!items)  return notfoundresponse(res ,null , "Item Not found")

//     return okresponse(res , items , "Cart Item Updated ")
//   } catch (error) {
//     console.log(error);
//     return servererrorresponse(res);
//   }
// };

// export const deleteCartItem = async (req: Request, res: Response) => {
//   try {
//     const { itemId } = req.params;
//     if (!itemId) return badrequestresponse(res, null, "Item Id is required");

//     const removed = await CartItemService.removeCartItem(req.user._id, itemId);
//     if (!removed) return notfoundresponse(res, null, "Cart Item Not removed");
//     return okresponse(res, removed, "Item deleted from cart");
//   } catch (error) {
//     console.log(error);
//     return servererrorresponse(res);
//   }
// };
