// src/modules/product/prod.controller.ts
import { Request, Response } from "express";
import { BaseController } from "../../core/base.controller";
import { ProductService } from "./prod.service";
import { okresponse, createdresponse, badrequestresponse, notfoundresponse, servererrorresponse } from "../../utils/Response";

class ProductController extends BaseController<ProductService> {
  constructor() {
    super(ProductService);
  }

  getAll = async (req: Request, res: Response) => {
    try {
      const products = await this.service.getAllWithPopulate();
      return okresponse(res, products, "Products fetched successfully");
    } catch (error) {
      console.error(error);
      return servererrorresponse(res);
    }
  };

  getOne = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      if (!id || Array.isArray(id)) {
          return badrequestresponse(res, null, "Invalid ID");
      }
      const product = await this.service.getOneWithPopulate(id);
      if (!product) return notfoundresponse(res, null, "Product not found");
      return okresponse(res, product, "Product fetched successfully");
    } catch (error) {
      console.error(error);
      return servererrorresponse(res);
    }
  };

  create = async (req: any, res: Response) => {
    try {
      const product = await this.service.createproduct(req.body, req.user);
      return createdresponse(res, product, "Product created successfully");
    } catch (error) {
      console.error(error);
      return servererrorresponse(res);
    }
  };

  update = async (req: any, res: Response) => {
    try {


      if (!req.user) {
      return badrequestresponse(res, null, "User not authenticated");
    }
      const product = await this.service.updateProduct(req.params.id, req.body, req.user);
      if (!product) return notfoundresponse(res, null, "Product not found");
      ;return okresponse(res, product, "Product updated successfully");
    } catch (error) {
      console.error(error);
      return servererrorresponse(res);
    }
  };

  
  delete = async (req: any, res: Response) => {
    try {
      const deleted = await this.service.deleteProduct(req.params.id);
      if (!deleted) return notfoundresponse(res, null, "Product not found");
      return okresponse(res, deleted, "Product deleted successfully");
    } catch (error) {
      console.error(error);
      return servererrorresponse(res);
    }
  };
}

export const productController = new ProductController();
