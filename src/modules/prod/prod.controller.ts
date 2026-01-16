import { Request, Response } from "express";
import * as productService from "./prod.service";
import { AuthRequest } from "../../middlewares/authenticate";
import {
  okresponse,
  createdresponse,
  badrequestresponse,
  notfoundresponse,
  servererrorresponse,
} from "../../utils/Response";

export const getallproducts = async (req: Request, res: Response) => {
  try {
    const products = await productService.getAllproducts();
    return okresponse(res, products, "Products fetched successfully");
  } catch (error) {
    console.error(error);
    return servererrorresponse(res);
  }
};

export const getproduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return badrequestresponse(res, null, "Invalid product id");
    }

    const product = await productService.getProduct(id);

    if (!product) {
      return notfoundresponse(res, null, "Product not found");
    }

    return okresponse(res, product, "Product fetched successfully");
  } catch (error) {
    console.error(error);
    return servererrorresponse(res);
  }
};

export const createproduct = async (req: AuthRequest, res: Response) => {
  try {
    const product = await productService.createproduct({
      ...req.body,
      userId: req.user,
    });

    return createdresponse(res, product, "Product created successfully");
  } catch (error) {
    console.error(error);
    return servererrorresponse(res);
  }
};

export const updateproduct = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return badrequestresponse(res, null, "Invalid product id");
    }

    const product = await productService.updateproduct(req.body, id, req.user);

    if (!product) {
      return notfoundresponse(res, null, "Product not found");
    }

    return okresponse(res, product, "Product updated successfully");
  } catch (error) {
    console.error(error);
    return servererrorresponse(res);
  }
};

export const deleteproduct = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return badrequestresponse(res, null, "Invalid product id");
    }

    await productService.deleteProduct(id);

    return okresponse(res, null, "Product deleted successfully");
  } catch (error) {
    console.error(error);
    return servererrorresponse(res);
  }
};
