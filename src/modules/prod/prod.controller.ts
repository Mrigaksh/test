import { Request, Response } from "express";
import * as productService from "./prod.service";
import { AuthRequest } from "../../middlewares/authenticate";


export const getallproducts = async (req: Request, res: Response) => {
  try {
    const products = await productService.getAllproducts();
    res.json(products);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
};


export const getproduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return res.status(400).json({ message: "Invalid product id" });
    }

    const product = await productService.getProduct(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
};


export const createproduct = async (req: AuthRequest, res: Response) => {
  try {
    const product = await productService.createproduct({
      ...req.body,
      userId: req.user,
    });

    res.status(201).json(product);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
};


export const updateproduct = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return res.status(400).json({ message: "Invalid product id" });
    }

    const product = await productService.updateproduct(
      req.body,
      id,
      req.user
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteproduct = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return res.status(400).json({ message: "Invalid product id" });
    }

    await productService.deleteProduct(id);

    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
};
